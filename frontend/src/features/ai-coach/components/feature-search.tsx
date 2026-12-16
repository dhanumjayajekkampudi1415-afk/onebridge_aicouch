import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface FeatureSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

/** Shared search field for the AI Coach landing page and resource centre. */
export function FeatureSearch({ value, onChange, placeholder = 'Search topics and features' }: FeatureSearchProps) {
  return (
    <div className="relative w-full max-w-md">
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
      <Input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="pl-9"
        aria-label={placeholder}
      />
    </div>
  );
}
