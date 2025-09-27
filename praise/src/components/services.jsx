import DartImg from '../assets/dart.png'
import FlutterImg from '../assets/flutter.png'
import ReactImg from '../assets/react.png'
import JavaImg from '../assets/Java.png'

function Services () {
  return (
    <div className='bg-indigo-800 m-20 p-10 rounded-xl'>

      <h1 className='text-3xl text-center text-white mt-10'>Services</h1>

      <div className='flex sm:flex-col lg:flex-row justify-center gap-6'>
        <div className="relative rounded-xl overflow-auto p-8 hover:animate-pulse ">
          <div className="overflow-hidden relative max-w-md mx-auto bg-white shadow-lg 
        ring-1 ring-black/5 rounded-xl flex items-center gap-6 dark:bg-slate-800 dark:highlight-white/5">
            <img src={DartImg} className='absolute w-19 h-19 rounded-full shadow-lg' />
            <div className='min-w-0 py-5 pl-28 pr-5'>
              <div className='text-slate-900 font-medium text-sm sm:text-base truncate dark:text-slate-200'>
                Dart for Mobile Frontend Development
              </div>
              <div className='text-slate-500 font-medium text-sm sm:text-base leading-tight truncate dark:text-slate-400'>
                Mobile Development
              </div>
            </div>
          </div>
        </div>
        <div className="relative rounded-xl overflow-auto p-8 hover:animate-pulse ">
          <div className="overflow-hidden relative max-w-md mx-auto bg-white shadow-lg 
        ring-1 ring-black/5 rounded-xl flex items-center gap-6 dark:bg-slate-800 dark:highlight-white/5">
            <img src={FlutterImg} className='absolute w-19 h-19 rounded-full shadow-lg' />
            <div className='min-w-0 py-5 pl-28 pr-5'>
              <div className='text-slate-900 font-medium text-sm sm:text-base truncate dark:text-slate-200'>
                Flutter Framework
              </div>
              <div className='text-slate-500 font-medium text-sm sm:text-base leading-tight truncate dark:text-slate-400'>
                Mobile Development
              </div>
            </div>
          </div>
        </div>
        <div className="relative rounded-xl overflow-auto p-8 hover:animate-pulse ">
          <div className="overflow-hidden relative max-w-md mx-auto bg-white shadow-lg 
        ring-1 ring-black/5 rounded-xl flex items-center gap-6 dark:bg-slate-800 dark:highlight-white/5">
            <img src={ReactImg} className='absolute w-19 h-19 rounded-full shadow-lg' />
            <div className='min-w-0 py-5 pl-28 pr-5'>
              <div className='text-slate-900 font-medium text-sm sm:text-base truncate dark:text-slate-200'>
                React for responsive websites
              </div>
              <div className='text-slate-500 font-medium text-sm sm:text-base leading-tight truncate dark:text-slate-400'>
                Web Development
              </div>
            </div>
          </div>
        </div>
        <div className="relative rounded-xl overflow-auto p-8 hover:animate-pulse ">
          <div className="overflow-hidden relative max-w-md mx-auto bg-white shadow-lg 
        ring-1 ring-black/5 rounded-xl flex items-center gap-6 dark:bg-slate-800 dark:highlight-white/5">
            <img src={JavaImg} className='absolute w-19 h-19 rounded-full shadow-lg' />
            <div className='min-w-0 py-5 pl-28 pr-5'>
              <div className='text-slate-900 font-medium text-sm sm:text-base truncate dark:text-slate-200'>
                Java for backend development
              </div>
              <div className='text-slate-500 font-medium text-sm sm:text-base leading-tight truncate dark:text-slate-400'>
                BackEnd Development
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Services;