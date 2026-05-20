import { useState } from "react";
import { AUDIO_TRACKS, AUDIO_TYPES, AudioTrack } from "../lib/data";

export default function Audio() {
  const [selectedType, setSelectedType] = useState("الكل");
  const [playingId, setPlayingId] = useState<string | null>(null);

  const filtered = AUDIO_TRACKS.filter(
    (t) => selectedType === "الكل" || t.type === selectedType
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 style={{ color: "#F5ECD7", fontSize: 26, fontWeight: 800, marginBottom: 24 }}>الصوتيات</h1>

      {/* Type Filter */}
      <div className="flex gap-2 flex-wrap mb-8">
        {AUDIO_TYPES.map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className="px-4 py-2 rounded-full text-sm font-medium transition-all"
            style={{
              backgroundColor: selectedType === type ? "#C9A227" : "#1E1E36",
              color: selectedType === type ? "#0C0C1A" : "#C8B99A",
              border: `1px solid ${selectedType === type ? "#C9A227" : "#2A2A40"}`,
            }}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Tracks */}
      <div className="flex flex-col gap-3">
        {filtered.map((track) => (
          <TrackRow
            key={track.id}
            track={track}
            isPlaying={playingId === track.id}
            onPress={() => setPlayingId(playingId === track.id ? null : track.id)}
          />
        ))}
      </div>

      {/* Mini player */}
      {playingId && (() => {
        const track = AUDIO_TRACKS.find((t) => t.id === playingId);
        if (!track) return null;
        return (
          <div
            className="fixed bottom-0 left-0 right-0 p-4 flex items-center gap-4"
            style={{ backgroundColor: "#14142A", borderTop: "1px solid #2A2A40" }}
          >
            <button
              onClick={() => setPlayingId(null)}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#C9A227" }}
            >
              <span style={{ color: "#0C0C1A", fontSize: 16 }}>⏹</span>
            </button>
            <div className="flex-1">
              <p style={{ color: "#F5ECD7", fontSize: 14, fontWeight: 600 }}>{track.title}</p>
              <p style={{ color: "#7A7A9D", fontSize: 12 }}>{track.speaker}</p>
            </div>
            <span style={{ color: "#7A7A9D", fontSize: 13 }}>{track.duration}</span>
          </div>
        );
      })()}
    </div>
  );
}

function TrackRow({ track, isPlaying, onPress }: { track: AudioTrack; isPlaying: boolean; onPress: () => void }) {
  const typeColors: Record<string, string> = {
    "قرآن": "#4DB6AC",
    "محاضرة": "#C9A227",
    "أذكار": "#9B59B6",
    "أناشيد": "#E67E22",
  };

  return (
    <div
      className="rounded-xl p-4 flex items-center gap-4 cursor-pointer transition-all"
      style={{
        backgroundColor: isPlaying ? "rgba(201,162,39,0.08)" : "#14142A",
        border: `1px solid ${isPlaying ? "rgba(201,162,39,0.4)" : "#2A2A40"}`,
      }}
      onClick={onPress}
    >
      <button
        className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 transition-all"
        style={{ backgroundColor: isPlaying ? "#C9A227" : "rgba(201,162,39,0.15)" }}
      >
        <span style={{ color: isPlaying ? "#0C0C1A" : "#C9A227", fontSize: 16 }}>
          {isPlaying ? "⏸" : "▶"}
        </span>
      </button>
      <div className="flex-1 min-w-0">
        <p style={{ color: "#F5ECD7", fontSize: 14, fontWeight: 600, marginBottom: 3 }} className="truncate">
          {track.title}
        </p>
        <p style={{ color: "#7A7A9D", fontSize: 12 }}>{track.speaker}</p>
      </div>
      <div className="flex flex-col items-end gap-1 flex-shrink-0">
        <span
          className="px-2 py-0.5 rounded-full text-xs font-bold"
          style={{ backgroundColor: `${typeColors[track.type] || "#7A7A9D"}22`, color: typeColors[track.type] || "#7A7A9D" }}
        >
          {track.type}
        </span>
        <span style={{ color: "#7A7A9D", fontSize: 12 }}>{track.duration}</span>
      </div>
    </div>
  );
}
