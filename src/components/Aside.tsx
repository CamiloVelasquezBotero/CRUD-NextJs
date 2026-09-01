import Link from "next/link";

export default function Aside() {
   return (
      <aside className="bg-slate-900 w-72 h-full flex flex-col shrink-0">

         <div className="flex items-center mx-5 my-5">
            <svg
               xmlns="http://www.w3.org/2000/svg"
               width="60"
               height="60"
               viewBox="0 0 24 24"
               fill="none"
               stroke="#007aff"
               strokeWidth="1"
               strokeLinecap="round"
               strokeLinejoin="round"
            >
               <path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2" />
               <path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z" />
               <path d="M9 12l.01 0" />
               <path d="M13 12l2 0" />
               <path d="M9 16l.01 0" />
               <path d="M13 16l2 0" />
            </svg>

            <Link href={'/'}>
               <h2 className="text-2xl font-black text-white ml-2 hover:text-blue-400 transition-colors">Crud Panel</h2>
            </Link>
         </div>
      </aside>
   )
}
