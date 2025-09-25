import DartImg from '../assets/dart.png'
import FlutterImg from '../assets/flutter.png'
import ReactImg from '../assets/react.png'
import JavaImg from '../assets/Java.png'

export const Services = () => {
  return (
    <div>
      <div className="relative rounded-xl overflow-autop-8 hover:animate-pulse ">
        <div className="overflow-hidden relative max-w-md mx-auto bg-white shadow-lg 
        ring-1 ring-black/5 rounded-xl flex items-center gap-6 dark:bg-slate-800 dark:highlight-white/5">
          <img src={DartImg} className='absolute w-28 h-28 shadow-lg'/>
          <div className='min-w-0 py-5 pl-28 pr-5'>
            <div className='text-slate-900 font-medium '>
              Dart for Mobile Frontend Development 
            </div>
            <div></div>
          </div>
        </div>
      </div>
      <div></div>
      <div></div>
      <div></div>
    </div>
  )
}
