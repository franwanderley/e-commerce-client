import { useFormStatus } from "react-dom";

export const SubmitButton = ({ title}: {title: string}) => {
   const { pending } = useFormStatus();

   return (
      <button
         type="submit"
         disabled={pending}
         className="w-full cursor-pointer rounded-md bg-blue-600 py-2 text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
      >
         {pending ? 'Carregando...' : title}
      </button>
   );
}