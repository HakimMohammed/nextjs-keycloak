import { deleteUser } from "@/lib/actions";

export default function DeleteUserForm({ id }: { id: string }) {
    const deleteUserWithId = deleteUser.bind(null, id);
    return (
        <form action={deleteUserWithId}>
            <button type="submit" className="cursor-pointer bg-red-400 rounded-md p-2 text-white hover:bg-red-500">
                Delete User
            </button>
        </form>
    );
}
