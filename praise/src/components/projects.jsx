import AllsetImg from '../assets/allset.png'
import RealEstateImg from '../assets/realestate.jpg'
import DrawPoker from '../assets/drawpoker.jpg'
import Oak from '../assets/oak.jpg'

function Projects() {
    return (
        <>
            <div className='bg-indigo-800 m-20 max-w-full'>
                <div className='grid justify-items-center m-10'>
                    <h1 className='text-3xl text-white mt-10'>Projects</h1>
                </div>

                <div>
                    <div className='grid grid-cols-2 gap-4 p-5'>
                        <div className='max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl hover:animate-pulse'>
                            <div className='md:flex'>
                                <div className='p-8'>
                                    <div className='uppercase tracking-wide text-sm to-indigo-500 font-semibold'>
                                        Allset Mobile App
                                    </div>

                                    <a href="#">Flutter & Dart</a>
                                    <p className='mt-2 text-slate-500'> I contributed to the development of AllSet by working on the front-end
                                        of the app using Flutter & Dart.
                                        My role focused on building user interfaces and ensuring a smooth, responsive design
                                        for a seamless user experience.
                                    </p>
                                </div>

                                <div className='md:shrink-0 p-5'>
                                    <img src={AllsetImg} alt='AllsetImg' width={150} height={150} />
                                </div>

                            </div>
                        </div>
                        <div className='max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl hover:animate-pulse'>
                            <div className='md:flex'>
                                <div className='md:shrink-0 p-5 '>
                                    <img src={RealEstateImg} alt='AllsetImg' width={150} height={150} />
                                </div>
                                <div className='p-8'>
                                    <div className='uppercase tracking-wide text-sm to-indigo-500 font-semibold'>
                                        Real Estate Website
                                    </div>

                                    <a href="#">HTML & CSS</a>
                                    <p className='mt-2 text-slate-500'>
                                        I designed and developed a real estate website using HTML and CSS that allows prospective buyers to browse available properties.
                                        The site showcases key details such as property images, prices,
                                        and square footage, providing users with a simple and accessible way to explore housing options.
                                    </p>
                                </div>



                            </div>
                        </div>
                    </div>
                    <hr />
                    <div className='grid grid-cols-2 gap-4 p-5'>
                        <div className='max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl hover:animate-pulse'>
                            <div className='md:flex'>
                                <div className='p-8'>
                                    <div className='uppercase tracking-wide text-sm to-indigo-500 font-semibold'>
                                        Poker Game
                                    </div>

                                    <a href="#">JavaScript</a>
                                    <p className='mt-2 text-slate-500'>
                                        I built an interactive Poker Game using JavaScript, where players can draw cards,
                                        evaluate hands, and play through simulated rounds.
                                        The project demonstrates my understanding of game logic,
                                        DOM manipulation, and user interaction while providing an engaging experience in the browser.
                                    </p>
                                </div>

                                <div className='md:shrink-0 p-5'>
                                    <img src={DrawPoker} alt='AllsetImg' width={150} height={150} />
                                </div>

                            </div>
                        </div>
                        <div className='max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl hover:animate-pulse'>
                            <div className='md:flex'>
                                <div className='md:shrink-0 p-5 '>
                                    <img src={Oak} alt='AllsetImg' width={150} height={150} />
                                </div>
                                <div className='p-8'>
                                    <div className='uppercase tracking-wide text-sm to-indigo-500 font-semibold'>
                                        Event Room Layout Planner
                                    </div>

                                    <a href="#">Interior Design Website</a>
                                    <p className='mt-2 text-slate-500'>
                                        I developed an interactive Event Room Layout Planner using JavaScript, 
                                        allowing users to select, drag, and drop tables to design a customized seating arrangement.
                                        The app included functionality to add or remove tables, organize layouts with spacing for staff and equipment, 
                                        and simulate different table sizes (long tables, large round tables, and small round tables). 
                                    </p>
                                </div>



                            </div>
                        </div>
                    </div>
                </div>


            </div>
        </>
    )
}

export default Projects;

