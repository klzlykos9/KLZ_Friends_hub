import { useState } from "react";
import { useNotes } from "@/hooks/use-notes";
import { NoteCard } from "@/components/NoteCard";
import { NoteDialog } from "@/components/NoteDialog";
import { Button } from "@/components/ui/button";
import { Plus, BookOpen, Clock, Activity, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { data: notes, isLoading } = useNotes();
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Notes are already sorted by backend usually, but let's ensure latest first
  const sortedNotes = notes?.sort((a, b) => 
    new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );

  const latestNote = sortedNotes?.[0];
  const recentNotes = sortedNotes?.slice(1, 4);

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold text-foreground mb-3"
          >
            Welcome back, Learner! 👋
          </motion.h1>
          <p className="text-muted-foreground text-lg">
            You've collected <span className="text-primary font-bold">{notes?.length || 0}</span> notes so far. Keep it up!
          </p>
        </div>
        <Button 
          onClick={() => setIsCreateOpen(true)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 rounded-2xl h-12 px-6 font-bold text-base transition-all hover:-translate-y-1 active:translate-y-0"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Note
        </Button>
      </div>

      {/* Featured / Last Update Section */}
      {latestNote && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-2xl shadow-indigo-500/20"
        >
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />

          <div className="relative p-8 md:p-12 flex flex-col md:flex-row gap-8 items-start md:items-center">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-sm font-medium">
                <Clock className="w-4 h-4" />
                Last Updated Note
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">{latestNote.title}</h2>
                <p className="text-white/80 text-lg line-clamp-2 max-w-2xl">
                  {latestNote.content}
                </p>
              </div>
              <div className="flex gap-4">
                 {/* Reusing NoteDialog logic for edit would be ideal, for now just show category */}
                 <span className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm text-sm font-medium border border-white/20 capitalize">
                   {latestNote.category.replace('_', ' ')}
                 </span>
              </div>
            </div>
            
            <div className="hidden md:flex items-center justify-center w-32 h-32 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20">
              <Activity className="w-12 h-12 text-white/80" />
            </div>
          </div>
        </motion.div>
      )}

      {/* Recent Notes Grid */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <BookOpen className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-display font-bold">Recent Notes</h2>
        </div>

        {(!recentNotes || recentNotes.length === 0) ? (
          <div className="text-center py-20 bg-muted/30 rounded-3xl border border-dashed border-border">
            <p className="text-muted-foreground mb-4">No other notes yet. Start writing!</p>
            <Button variant="outline" onClick={() => setIsCreateOpen(true)}>Create Note</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentNotes.map((note, idx) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * (idx + 1) }}
              >
                <NoteCard note={note} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <NoteDialog open={isCreateOpen} onOpenChange={setIsCreateOpen} />
    </div>
  );
}
