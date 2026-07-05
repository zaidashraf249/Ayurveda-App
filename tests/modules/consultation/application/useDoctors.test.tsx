import { renderHook, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import { useDoctors } from '../../../../modules/consultation/application/hooks/useDoctors';
import * as di from '../../../../modules/consultation/application/di';

jest.mock('../../../../modules/consultation/application/di', () => ({
  getDoctorsUseCase: {
    execute: jest.fn(),
  },
}));

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
});

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

describe('useDoctors hook', () => {
  it('calls execute on getDoctorsUseCase', async () => {
    (di.getDoctorsUseCase.execute as jest.Mock).mockResolvedValue([]);
    
    const { result } = renderHook(() => useDoctors(), { wrapper });
    
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    
    expect(result.current.data).toEqual([]);
    expect(di.getDoctorsUseCase.execute).toHaveBeenCalled();
  });
});
