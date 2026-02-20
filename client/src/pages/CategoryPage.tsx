import { useState } from "react";
import { useRoute } from "wouter";
import { useNotes } from "@/hooks/use-notes";
import { NoteCard } from "@/components/NoteCard";
import { NoteDialog } from "@/components/NoteDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, FilterX, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { CATEGORIES } from "@shared/schema";

export default function CategoryPage() {
  const [match, params] = useRoute("/category/:slug");
  const slug = params?.slug;
  const { data: notes, isLoading } = useNotes();
  const [search, setSearch] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  if (!match || !slug) return null;

  // Filter notes by category and search
  const filteredNotes = notes?.filter(note => {
    const matchesCategory = note.category === slug;
    const matchesSearch = note.title.toLowerCase().includes(search.toLowerCase()) || 
                         note.content.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categoryTitle = slug.split('_').map(w => w === 'bbc' ? 'BBC' : w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const categoryDescription = `All your notes related to ${categoryTitle.toLowerCase()}.`;

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2 block">Category</span>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-2">
            {categoryTitle}
          </h1>
          <p className="text-muted-foreground text-lg">{categoryDescription}</p>
        </div>
        <Button 
          onClick={() => setIsCreateOpen(true)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 rounded-2xl h-12 px-6 font-bold"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Note
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input 
          placeholder={`Search in ${categoryTitle}...`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-12 h-14 rounded-2xl bg-card border-border/50 text-lg shadow-sm focus-visible:ring-primary/20"
        />
      </div>

      {!filteredNotes?.length ? (
        <div className="text-center py-20 bg-muted/30 rounded-3xl border border-dashed border-border">
          <div className="inline-flex p-4 rounded-full bg-muted mb-4 text-muted-foreground">
            {search ? <FilterX className="w-8 h-8" /> : <Plus className="w-8 h-8" />}
          </div>
          <h3 className="text-xl font-bold font-display mb-2">No notes found</h3>
          <p className="text-muted-foreground mb-6">
            {search ? "Try adjusting your search terms." : "Be the first to add a note in this category!"}
          </p>
          {!search && (
            <Button onClick={() => setIsCreateOpen(true)}>Create Note</Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map((note, idx) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05 * idx }}
            >
              <NoteCard note={note} />
            </motion.div>
          ))}
        </div>
      )}

      <NoteDialog 
        open={isCreateOpen} 
        onOpenChange={setIsCreateOpen} 
        defaultCategory={slug}
      />
    </div>
  );
}
