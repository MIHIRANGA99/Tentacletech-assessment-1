import { ExclamationCircleIcon } from '@heroicons/react/24/solid'

type Props = {
    message: string;
}

const Error = (props: Props) => {
  return (
    <div className='absolute z-50 backdrop-blur-md w-full h-full flex justify-center items-center'>
        <div className='bg-white rounded-md w-1/2 p-4'>
            <div className='w-full flex justify-center'>
              <ExclamationCircleIcon className='h-10 w-10 text-red-500' />
            </div>
            <label className='w-full flex justify-center text-red-500 font-semibold text-lg'>{props.message}</label>
        </div>
    </div>
  )
}

export default Error