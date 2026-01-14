import React from 'react';
import { Card, CardContent, Typography, Button, Box } from '@mui/material';
import styled from 'styled-components';

// --- Styled Components Version ---
const StyledCard = styled.div`
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  border: 1px solid #f3f4f6;
  width: 100%;
  max-width: 20rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);
    transform: translateY(-4px);
  }
`;

const StyledTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: #1e293b;
`;

const StyledDescription = styled.p`
  font-size: 0.875rem;
  color: #64748b;
  line-height: 1.5;
`;

const StyledButton = styled.button`
  background-color: #ec4899;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #db2777;
  }
`;

const MultiStyleDemo = () => {
    return (
        <div className="w-full py-20 px-4 bg-white border-t border-gray-100">
            <div className="max-w-7xl mx-auto space-y-12">
                <div className="text-center space-y-4">
                    <h2 className="text-3xl font-bold text-slate-900">Multi-Styling Challenge</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto">
                        One UI, three different styling methods. This section demonstrates how to achieve similar results using Tailwind, MUI, and Styled Components.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start justify-items-center">

                    {/* 1. Tailwind CSS Version */}
                    <div className="flex flex-col bg-white rounded-2xl p-6 shadow-md border border-gray-100 w-full max-w-xs space-y-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                        <div className="w-12 h-12 bg-sky-100 text-sky-600 rounded-xl flex items-center justify-center">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-slate-800">Tailwind CSS</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            Styled purely using utility classes. Fast to build and extremely performant with zero runtime overhead.
                        </p>
                        <button className="bg-sky-500 hover:bg-sky-600 text-white font-semibold py-2 px-4 rounded-full transition-colors text-sm">
                            Utility Power
                        </button>
                    </div>

                    {/* 2. Material UI Version */}
                    <Card sx={{
                        maxWidth: 320,
                        width: '100%',
                        borderRadius: 4,
                        boxShadow: 3,
                        border: '1px solid #f1f5f9',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            boxShadow: 6,
                            transform: 'translateY(-4px)'
                        }
                    }}>
                        <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Box sx={{
                                width: 48,
                                height: 48,
                                bgcolor: '#eff6ff',
                                color: '#2563eb',
                                borderRadius: 3,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            </Box>
                            <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b' }}>
                                Material UI
                            </Typography>
                            <Typography variant="body2" sx={{ color: '#64748b', lineHeight: 1.6 }}>
                                Styled using MUI components and the 'sx' prop. Provides a robust design system with rich accessibility out of the box.
                            </Typography>
                            <Button
                                variant="contained"
                                sx={{
                                    bgcolor: '#3b82f6',
                                    borderRadius: 10,
                                    textTransform: 'none',
                                    fontWeight: 600,
                                    '&:hover': { bgcolor: '#2563eb' }
                                }}
                            >
                                Component Power
                            </Button>
                        </CardContent>
                    </Card>

                    {/* 3. Styled Components Version */}
                    <StyledCard>
                        <div className="w-12 h-12 bg-pink-100 text-pink-600 rounded-xl flex items-center justify-center">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                            </svg>
                        </div>
                        <StyledTitle>Styled Components</StyledTitle>
                        <StyledDescription>
                            Styled using CSS-in-JS. Encapsulates styles within components for local scoping and dynamic styling based on props.
                        </StyledDescription>
                        <StyledButton>Dynamic Power</StyledButton>
                    </StyledCard>

                </div>
            </div>
        </div>
    );
};

export default MultiStyleDemo;
