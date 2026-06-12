type Props = {
    role: string;
};

export default function RoleBadge(
    { role }: Props
) {

    return (
        <div
            className="
                bg-blue-100
                p-2
                rounded
                mb-4
            "
        >
            Logged in as:
            <b> {role}</b>
        </div>
    );
}