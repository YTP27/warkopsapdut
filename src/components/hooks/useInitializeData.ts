import { useState, useEffect } from 'react';
import { projectId, publicAnonKey } from '../../utils/supabase/info';

export function useInitializeData() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);

  const baseUrl = `https://${projectId}.supabase.co/functions/v1/make-server-8185640a`;

  const initializeSampleData = async () => {
    try {
      setIsInitializing(true);
      
      const response = await fetch(`${baseUrl}/init-sample-data`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${publicAnonKey}` }
      });
      
      const result = await response.json();
      
      if (result.success) {
        setIsInitialized(true);
        console.log('Sample data initialized successfully');
      } else {
        console.error('Failed to initialize sample data:', result.error);
      }
    } catch (error) {
      console.error('Error initializing sample data:', error);
    } finally {
      setIsInitializing(false);
    }
  };

  useEffect(() => {
    // Check if data needs to be initialized
    const checkAndInitialize = async () => {
      try {
        // Check if products exist
        const response = await fetch(`${baseUrl}/products`, {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        });
        
        const result = await response.json();
        
        if (result.success && result.data.length === 0) {
          // No products found, initialize sample data
          await initializeSampleData();
        } else {
          setIsInitialized(true);
        }
      } catch (error) {
        console.log('Error checking data, will initialize:', error);
        await initializeSampleData();
      }
    };

    checkAndInitialize();
  }, []);

  return {
    isInitialized,
    isInitializing,
    initializeSampleData
  };
}