import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.notes.list.path, async (req, res) => {
    const notes = await storage.getNotes();
    res.json(notes);
  });

  app.get(api.notes.get.path, async (req, res) => {
    const note = await storage.getNote(Number(req.params.id));
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }
    res.json(note);
  });

  app.post(api.notes.create.path, async (req, res) => {
    try {
      const input = api.notes.create.input.parse(req.body);
      const note = await storage.createNote(input);
      res.status(201).json(note);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.put(api.notes.update.path, async (req, res) => {
    try {
      const input = api.notes.update.input.parse(req.body);
      const note = await storage.updateNote(Number(req.params.id), input);
      res.json(note);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.delete(api.notes.delete.path, async (req, res) => {
    await storage.deleteNote(Number(req.params.id));
    res.status(204).send();
  });

  app.post(api.chat.generate.path, async (req, res) => {
    try {
      const { message } = api.chat.generate.input.parse(req.body);
      
      const notes = await storage.getNotes();
      const notesContext = notes.map(n => `[${n.category}] ${n.title}: ${n.content}`).join('\n\n');
      
      // the OPENAI_API_KEY environment variable is automatically provided by the AI integration
      const openai = new OpenAI(); 
      
      const response = await openai.chat.completions.create({
        model: "gpt-4o", 
        messages: [
          {
            role: "system",
            content: "You are an English tutor AI for 'asd learn with friends'. You specialize in teaching idioms, grammar, sentence structure, tenses, pronunciation, and BBC accent. Use the user's notes to personalize your answers when relevant.\n\nUser Notes Context:\n" + notesContext
          },
          {
            role: "user",
            content: message
          }
        ]
      });

      res.json({ response: response.choices[0].message.content || "I couldn't generate a response." });
    } catch (err) {
      console.error("Chat error:", err);
      res.status(500).json({ response: "Sorry, I encountered an error while processing your request. Please ensure the OpenAI API key is set up correctly." });
    }
  });

  // Seed data
  const existingNotes = await storage.getNotes();
  if (existingNotes.length === 0) {
    await storage.createNote({
      title: "Welcome to asd learn with friends",
      content: "This is your first note! You can organize notes by grammar, sentence, tenses, pronunciation, bbc_accent, and idioms.",
      category: "grammar"
    });
    await storage.createNote({
      title: "Common Idioms",
      content: "1. Bite the bullet - to endure a painful experience\n2. Break the ice - to initiate a conversation",
      category: "idioms"
    });
    await storage.createNote({
      title: "Present Perfect Tense",
      content: "Used to describe an action that happened at an unspecified time before now. Example: I have eaten.",
      category: "tenses"
    });
  }

  return httpServer;
}