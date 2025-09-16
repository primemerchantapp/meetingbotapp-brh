'use client';

import { ReactNode, useEffect, useState } from 'react';
import { StreamVideoClient, StreamVideo } from '@stream-io/video-react-sdk';
import { useUser } from '@clerk/nextjs';

import { tokenProvider } from '@/actions/stream.actions';
import Loader from '@/components/Loader';

const API_KEY = process.env.NEXT_PUBLIC_STREAM_API_KEY;

const StreamVideoProvider = ({ children }: { children: ReactNode }) => {
  const [videoClient, setVideoClient] = useState<StreamVideoClient>();
  const [error, setError] = useState<string | null>(null);
  const { user, isLoaded } = useUser();

  useEffect(() => {
    if (!isLoaded || !user) return;
    if (!API_KEY) {
      setError('Stream API key is missing. Please add it to your .env.local file.');
      return;
    }

    const client = new StreamVideoClient({
      apiKey: API_KEY,
      user: { id: user?.id, name: user?.username || user?.id, image: user?.imageUrl },
      tokenProvider,
    });

    const connectAndSetClient = async () => {
      try {
        await client.connectUser(
          { id: user.id, name: user.username || user.id, image: user.imageUrl },
          tokenProvider
        );
        setVideoClient(client);
      } catch (error) {
        console.error('Stream connection error:', error);
        setError('Failed to connect to the video service. Please check your Stream API credentials.');
      }
    };

    connectAndSetClient();

    return () => {
      client.disconnectUser();
      setVideoClient(undefined);
    };
  }, [user, isLoaded]);

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-dark-2">
        <div className="max-w-md rounded-lg bg-dark-1 p-6 text-center">
          <h2 className="mb-4 text-xl font-bold text-white">Video Service Unavailable</h2>
          <p className="mb-4 text-gray-300">{error}</p>
          <p className="text-sm text-gray-400">
            Please ensure your Stream API key and secret are correct in your .env.local file.
          </p>
        </div>
      </div>
    );
  }

  if (!videoClient) return <Loader />;

  return <StreamVideo client={videoClient}>{children}</StreamVideo>;
};

export default StreamVideoProvider;
