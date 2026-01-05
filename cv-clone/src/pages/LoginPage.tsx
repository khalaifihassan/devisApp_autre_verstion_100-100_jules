// src/pages/LoginPage.tsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { signInWithEmail } from '../services/authService';
import { useAuthStore } from '../store/authStore';

export const LoginPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { error, isLoading } = useAuthStore();

  const onSubmit = async (data: any) => {
    try {
      await signInWithEmail(data.email, data.password);
      // The user state will be updated by the auth listener
    } catch (e) {
      // Error is handled in the service and set in the store
      console.error("Login failed", e);
    }
  };

  return (
    <div className="p-4 border rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-4">
          <label className="block mb-1">Email</label>
          <input
            type="email"
            {...register('email', { required: 'Email is required' })}
            className="w-full p-2 border rounded"
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email.message as string}</p>}
        </div>
        <div className="mb-4">
          <label className="block mb-1">Password</label>
          <input
            type="password"
            {...register('password', { required: 'Password is required' })}
            className="w-full p-2 border rounded"
          />
          {errors.password && <p className="text-red-500 text-sm">{errors.password.message as string}</p>}
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          {isLoading ? 'Logging in...' : 'Login'}
        </button>
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </form>
    </div>
  );
};
