import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCreateNote, useUpdateNote } from "@/hooks/use-notes";
import { CATEGORIES, type Note } from "@shared/schema";
import { Plus, Loader2 } from "lucide-react";

interface NoteDialogProps {
  note?: Note;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultCategory?: string;
}

export function NoteDialog({ note, open, onOpenChange, defaultCategory }: NoteDialogProps) {
  const isEditing = !!note;
  const createMutation = useCreateNote();
  const updateMutation = useUpdateNote();

  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [category, setCategory] = useState(note?.category || defaultCategory || CATEGORIES[0]);

  // Reset form when dialog opens/closes or note changes
  useEffect(() => {
    if (open) {
      setTitle(note?.title || "");
      setContent(note?.content || "");
      setCategory(note?.category || defaultCategory || CATEGORIES[0]);
    }
  }, [open, note, defaultCategory]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Safety check for category
    if (!CATEGORIES.includes(category as any)) return;

    if (isEditing && note) {
      await updateMutation.mutateAsync({
        id: note.id,
        title,
        content,
        category: category as typeof CATEGORIES[number],
      });
    } else {
      await createMutation.mutateAsync({
        title,
        content,
        category: category as typeof CATEGORIES[number],
      });
    }
    onOpenChange(false);
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  // Format category name for display (e.g., bbc_accent -> BBC Accent)
  const formatCategory = (cat: string) => {
    return cat.split('_').map(word => 
      word === 'bbc' ? 'BBC' : word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl bg-card border-none shadow-2xl rounded-3xl p-0 overflow-hidden">
        <div className="px-6 py-6 border-b border-border/40 bg-muted/30">
          <DialogTitle className="text-2xl font-display font-bold text-foreground">
            {isEditing ? "Edit Note" : "Create New Note"}
          </DialogTitle>
          <p className="text-muted-foreground mt-1 text-sm">
            Capture your learning moments and ideas.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Title</Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Present Perfect Continuous"
                className="h-12 text-lg font-medium bg-muted/30 border-border/50 focus-visible:ring-primary/20 rounded-xl"
                required
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="h-12 bg-muted/30 border-border/50 focus:ring-primary/20 rounded-xl">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {formatCategory(cat)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Content</Label>
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your notes here..."
                className="min-h-[200px] resize-none bg-muted/30 border-border/50 focus-visible:ring-primary/20 rounded-xl leading-relaxed"
                required
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
              className="mr-3 hover:bg-muted text-muted-foreground"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 rounded-xl h-11 shadow-lg shadow-primary/20 hover:shadow-xl transition-all"
            >
              {isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {isEditing ? "Save Changes" : "Create Note"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
