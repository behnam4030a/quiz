import Link from "next/link";
import { quiz } from "./data";

export default function Home() {
  const totalQuestions = quiz.questions.length;
  const maxScore = totalQuestions * 5;

  return (
    <div className='min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center p-4'>
      <div className='w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden'>
        <div className='bg-indigo-600 px-8 py-10 text-center'>
          <div className='w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4'>
            <span className='text-4xl'>🧠</span>
          </div>
          <h1 className='text-3xl font-bold text-white mb-2'>اپلیکیشن Quiz</h1>
          <p className='text-indigo-200 text-sm'>دانش خود را بیازمایید</p>
        </div>

        <div className='p-8'>
          <div className='grid grid-cols-2 gap-4 mb-8'>
            <div className='bg-indigo-50 rounded-2xl p-4 text-center'>
              <p className='text-3xl font-bold text-indigo-600'>{totalQuestions}</p>
              <p className='text-sm text-gray-500 mt-1'>تعداد سوالات</p>
            </div>
            <div className='bg-purple-50 rounded-2xl p-4 text-center'>
              <p className='text-3xl font-bold text-purple-500'>{maxScore}</p>
              <p className='text-sm text-gray-500 mt-1'>حداکثر امتیاز</p>
            </div>
          </div>

          <div className='bg-gray-50 rounded-2xl p-4 mb-8 space-y-2'>
            <div className='flex items-center gap-2 text-gray-600 text-sm'>
              <span className='text-indigo-500'>✓</span>
              به هر سوال پاسخ دهید و سوال بعدی را ببینید
            </div>
            <div className='flex items-center gap-2 text-gray-600 text-sm'>
              <span className='text-indigo-500'>✓</span>
              هر پاسخ صحیح ۵ امتیاز دارد
            </div>
            <div className='flex items-center gap-2 text-gray-600 text-sm'>
              <span className='text-indigo-500'>✓</span>
              در پایان نتیجه کامل را مشاهده کنید
            </div>
          </div>

          <Link href='/quiz' className='block'>
            <button className='w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl transition-colors duration-200'>
              شروع آزمون ←
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
