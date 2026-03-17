import { PersonCard } from "./person-card";
import { useTranslation } from "@/hooks/use-translate";

type Person = {
    id: number;
    localized_name: string;
    type: string;
    photo?: string | null;
};

type CastCrewListProps = {
    persons?: Person[];
};

export function CastCrewList({ persons }: CastCrewListProps) {
    if (!persons || persons.length === 0) return null;
    const {t} = useTranslation() 

    return (
        <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-3">
                {t('app.cast')}
            </h2>

            <div className="flex flex-wrap gap-3">
                {persons.map((person) => (
                    <PersonCard key={person.id} person={person} />
                ))}
            </div>
        </div>
    );
}