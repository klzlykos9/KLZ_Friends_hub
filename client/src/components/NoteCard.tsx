import { format } from "date-fns";
import { type Note } from "@shared/schema";
import { Edit2, Trash2, Calendar, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDeleteNote } from "@/hooks/use-notes";
import { useState } from "react";
import { NoteDialog } from "./NoteDialog";
import { motion } from "framer-motion";

const CATEGORY_COLORS: Record<string, string> = {
  grammar: "bg-blue-100 text-blue-700",
  sentence: "bg-green-100 text-green-700",
  tenses: "bg-purple-100 text-purple-700",
  pronunciation: "bg-orange-100 text-orange-700",
  bbc_accent: "bg-red-100 text-red-700",
  idioms: "bg-teal-100 text-teal-700",
};

export function NoteCard({ note }: { note: Note }) {
  const deleteMutation = useDeleteNote();
  const [isEditOpen, setIsEditOpen] = useState(false);

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this note?")) {
      deleteMutation.mutate(note.id);
    }
  };

  const formatCategory = (cat: string) => {
    return cat.split('_').map(word => 
      word === 'bbc' ? 'BBC' : word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        whileHover={{ y: -5 }}
        transition={{ duration: 0.2 }}
        className="group relative bg-card hover:bg-card/80 border border-border/50 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col h-full"
      >
        <div className="flex items-start justify-between mb-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${CATEGORY_COLORS[note.category] || "bg-gray-100 text-gray-700"}`}>
            {formatCategory(note.category)}
          </span>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsEditOpen(true)}
              className="h-8 w-8 hover:bg-primary/10 hover:text-primary rounded-full"
            >
              <Edit2 className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleDelete}
              className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive rounded-full"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <h3 className="font-display font-bold text-xl mb-3 line-clamp-2 text-foreground group-hover:text-primary transition-colors">
          {note.title}
        </h3>
        
        <p className="text-muted-foreground text-sm line-clamp-4 leading-relaxed mb-6 flex-grow">
          {note.content}
        </p>

        <div className="flex items-center text-xs text-muted-foreground/60 gap-4 mt-auto pt-4 border-t border-border/30">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {format(new Date(note.updatedAt), "MMM d, yyyy")}
          </div>
        </div>
      </motion.div>

      <NoteDialog 
        open={isEditOpen} 
        onOpenChange={setIsEditOpen} 
        note={note} 
      />
    </>
  );
}
