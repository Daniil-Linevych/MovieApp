type Person = {
    id: number;
    localized_name: string;
    type: string;
    photo?: string | null;
};

export function PersonCard({ person }: { person: Person }) {
    return (
        <div className="flex items-center gap-2 px-3 py-2 bg-white border rounded-lg text-sm">
            {person.photo ? (
                <img
                    src={person.photo}
                    alt={person.localized_name}
                    className="w-8 h-8 rounded-full object-cover"
                />
            ) : (
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-xs font-medium">
                    {person.localized_name[0]}
                </div>
            )}

            <div>
                <p className="font-medium text-gray-800">
                    {person.localized_name}
                </p>
                <p className="text-gray-400 text-xs">
                    {person.type}
                </p>
            </div>
        </div>
    );
}