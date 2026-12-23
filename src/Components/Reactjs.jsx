import { Link } from "react-router-dom"

const Reactjs = () => {
  return (
    <>
    <section class="min-h-screen bg-linear-to-r from-slate-950 via-sky-600 to-cyan-400">
        <section> 
             <div class="p-10 flex justify-evenly flex-wrap gap-x-2 gap-y-10">        
                <div class="flex flex-col justify-start gap-14 w-65 h-55 bg-white/10 border border-white/30 shadow-lg backdrop-blur-12px rounded-2xl transition-transform duration-700 hover:-translate-y-4">
                <div class="text-center pt-3">
                    <h1 class="text-white text-2xl font-bold">Day-8</h1>
                </div>
                <div class="flex justify-evenly">
                    <h1 class="text-white text-2xl font-bold">Task-1</h1>
                    <Link to="/Day8task1" className="inline-block text-center text-white text-xl font-bold bg-white/10 border border-white/30 shadow-lg backdrop-blur-12px w-20 rounded-xl transition-transform duration-600 hover:translate-x-3">View</Link>
                </div>
                </div>
                </div>
        </section>
    </section>
    </>
  )
}

export default Reactjs