import { useTranslation } from "@/hooks/use-translate";
import type { MovieScreenshot } from "@/types/movie";

interface ScreenshotsGridProps {
  screenshots?: MovieScreenshot[];
}

export default function ScreenshotsGrid({ screenshots }: ScreenshotsGridProps) {
  if (!screenshots || screenshots.length === 0) return null;

  const {t} = useTranslation()

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold text-gray-800">{t('app.screenshots')}</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {screenshots.map((screenshot) => (
          <a
            key={screenshot.id}
            href={`/storage/${screenshot.path}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-video rounded-xl overflow-hidden border bg-gray-100 shadow-sm hover:shadow-md transition"
          >
            <img
              src={`/storage/${screenshot.path}`}
              alt="Movie screenshot"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
            />

            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
              <span className="text-white text-sm font-medium">
                {t('app.btn_view')}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}