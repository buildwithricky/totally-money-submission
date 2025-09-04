import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import type { EmploymentStatus, UserInput } from '../domain/types'

const schema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  employmentStatus: z.custom<EmploymentStatus>((val) => {
    return ['Full time', 'Part time', 'Student', 'Unemployed'].includes(val as string)
  }, 'Please select a valid employment status'),
  annualIncome: z.coerce.number().nonnegative('Annual income must be zero or positive'),
  houseNumber: z.string().optional(),
  postcode: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

export function UserForm({ onSubmit }: { onSubmit: (u: UserInput) => void }) {
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting } 
  } = useForm<FormValues>({
    resolver: zodResolver(schema) as never,
    defaultValues: { employmentStatus: 'Full time' as EmploymentStatus }
  })

  const onFormSubmit = (data: FormValues) => {
    onSubmit(data as UserInput)
  }

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-lg">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Credit Card Application</h2>
        <p className="text-gray-600">Please fill in your details to check eligibility</p>
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
        {/* Full Name */}
        <div className="space-y-2">
          <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Enter your full name"
            className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.fullName 
                ? 'border-red-300 bg-red-50 focus:border-red-500 focus:ring-red-500' 
                : 'border-gray-300 hover:border-gray-400 focus:border-blue-500'
            }`}
            {...register('fullName')}
          />
          {errors.fullName && (
            <p role="alert" className="text-sm text-red-600 flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Date of Birth */}
        <div className="space-y-2">
          <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700">
            Date of Birth *
          </label>
          <input
            id="dateOfBirth"
            type="date"
            className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.dateOfBirth 
                ? 'border-red-300 bg-red-50 focus:border-red-500 focus:ring-red-500' 
                : 'border-gray-300 hover:border-gray-400 focus:border-blue-500'
            }`}
            {...register('dateOfBirth')}
          />
          {errors.dateOfBirth && (
            <p role="alert" className="text-sm text-red-600 flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.dateOfBirth.message}
            </p>
          )}
        </div>

        {/* Employment Status */}
        <div className="space-y-2">
          <label htmlFor="employmentStatus" className="block text-sm font-medium text-gray-700">
            Employment Status *
          </label>
          <select
            id="employmentStatus"
            className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${
              errors.employmentStatus 
                ? 'border-red-300 bg-red-50 focus:border-red-500 focus:ring-red-500' 
                : 'border-gray-300 hover:border-gray-400 focus:border-blue-500'
            }`}
            {...register('employmentStatus')}
          >
            <option value="Full time">Full time</option>
            <option value="Part time">Part time</option>
            <option value="Student">Student</option>
            <option value="Unemployed">Unemployed</option>
          </select>
          {errors.employmentStatus && (
            <p role="alert" className="text-sm text-red-600 flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.employmentStatus.message}
            </p>
          )}
        </div>

        {/* Annual Income */}
        <div className="space-y-2">
          <label htmlFor="annualIncome" className="block text-sm font-medium text-gray-700">
            Annual Income * (£)
          </label>
          <input
            id="annualIncome"
            type="number"
            min="0"
            step="1000"
            placeholder="e.g. 30000"
            className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.annualIncome 
                ? 'border-red-300 bg-red-50 focus:border-red-500 focus:ring-red-500' 
                : 'border-gray-300 hover:border-gray-400 focus:border-blue-500'
            }`}
            {...register('annualIncome')}
          />
          {errors.annualIncome && (
            <p role="alert" className="text-sm text-red-600 flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.annualIncome.message}
            </p>
          )}
        </div>

        {/* Address Section */}
        <div className="border-t pt-6">
          <h3 className="text-lg font-medium text-gray-800 mb-4">Address (Optional)</h3>
          
          <div className="grid grid-cols-2 gap-4">
            {/* House Number */}
            <div className="space-y-2">
              <label htmlFor="houseNumber" className="block text-sm font-medium text-gray-700">
                House Number
              </label>
              <input
                id="houseNumber"
                type="text"
                placeholder="e.g. 123"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                {...register('houseNumber')}
              />
            </div>

            {/* Postcode */}
            <div className="space-y-2">
              <label htmlFor="postcode" className="block text-sm font-medium text-gray-700">
                Postcode
              </label>
              <input
                id="postcode"
                type="text"
                placeholder="e.g. SW1A 1AA"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 uppercase"
                {...register('postcode')}
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-[1.02] hover:shadow-lg disabled:scale-100 disabled:shadow-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Checking eligibility...
            </span>
          ) : (
            'Check Eligibility'
          )}
        </button>
      </form>
    </div>
  )
}