import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Cloud, Sun, CloudRain, Loader2 } from 'lucide-react';

interface WeatherWidgetProps {
  location: string;
}

export default function WeatherWidget({ location }: WeatherWidgetProps) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['weather', location],
    queryFn: async () => {
      const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
      if (!apiKey) return null; // Handle missing API key
      const res = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`);
      return res.data;
    },
    enabled: !!location,
  });

  if (!location) return null;
  if (isLoading) return <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#94a3b8' }}><Loader2 size={14} className="animate-spin" /> Loading weather...</div>;
  if (error || !data) return <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Weather unavailable</div>;

  const getIcon = (main: string) => {
    switch (main.toLowerCase()) {
      case 'clouds': return <Cloud size={16} />;
      case 'rain': return <CloudRain size={16} />;
      case 'clear': return <Sun size={16} />;
      default: return <Cloud size={16} />;
    }
  };

  return (
    <div style={{ 
      display: 'inline-flex', 
      alignItems: 'center', 
      gap: '8px', 
      padding: '4px 8px', 
      background: 'rgba(255,255,255,0.05)', 
      borderRadius: '12px',
      fontSize: '0.85rem'
    }}>
      {getIcon(data.weather[0].main)}
      <span>{Math.round(data.main.temp)}°C, {data.weather[0].description}</span>
    </div>
  );
}
