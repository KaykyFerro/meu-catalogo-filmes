import { archiveEmbedUrl } from "@/lib/archive";

export default function ArchiveMoviePage({ params }: { params: { id: string } }) {
  return (
    <div className="pt-24 px-6 md:px-12 pb-16 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Assistindo</h1>
      <div className="aspect-video bg-black rounded overflow-hidden">
        <iframe
          src={archiveEmbedUrl(params.id)}
          title="Reprodutor de vídeo do Internet Archive"
          className="w-full h-full"
          allowFullScreen
        />
      </div>
      <p className="text-gray-400 text-sm mt-4">
        Vídeo hospedado no Internet Archive. Conteúdo de domínio público.
      </p>
    </div>
  );
}
