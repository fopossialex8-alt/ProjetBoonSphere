
import React, { useState, useEffect, useRef } from 'react';
import { INITIAL_TERMS } from '../constants';
import { TermRecord } from '../types';

interface AutocompleteSearchProps {
  placeholder: string;
  onSelect: (term: TermRecord) => void;
  className?: string;
  inputClassName?: string;
}

const AutocompleteSearch: React.FC<AutocompleteSearchProps> = ({ placeholder, onSelect, className, inputClassName }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<TermRecord[]>([]);
  const [show, setShow] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShow(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (val.length > 1) {
      const filtered = INITIAL_TERMS.filter(t => 
        t.termeFr.toLowerCase().includes(val.toLowerCase()) ||
        t.termeNgiem.toLowerCase().includes(val.toLowerCase()) ||
        (t.termeEn && t.termeEn.toLowerCase().includes(val.toLowerCase()))
      ).slice(0, 5);
      setSuggestions(filtered);
      setShow(true);
    } else {
      setSuggestions([]);
      setShow(false);
    }
  };

  const handleSelect = (term: TermRecord) => {
    setQuery(term.termeFr);
    setShow(false);
    onSelect(term);
  };

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <input
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={handleChange}
        onFocus={() => query.length > 1 && setShow(true)}
        className={inputClassName || "w-full px-6 py-4 rounded-2xl bg-white border-2 border-stone-100 focus:border-amber-500 outline-none shadow-sm transition-all"}
      />
      <i className="fas fa-search absolute right-6 top-1/2 -translate-y-1/2 text-stone-300"></i>

      {show && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-stone-100 z-[200] overflow-hidden animate-fade-in">
          {suggestions.map((s) => (
            <button
              key={s.id}
              onClick={() => handleSelect(s)}
              className="w-full text-left px-6 py-4 hover:bg-amber-50 transition-colors flex items-center justify-between group"
            >
              <div>
                <p className="font-bold text-stone-800 group-hover:text-amber-700">{s.termeFr}</p>
                <p className="text-[10px] text-stone-400 italic">{s.termeNgiem}</p>
              </div>
              <i className="fas fa-arrow-right text-[10px] text-stone-200 group-hover:text-amber-500 transition-all"></i>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default AutocompleteSearch;
