import React, { useState, useEffect } from 'react';
import { ArrowLeft, Cloud, Sun, Wind, Droplets, MapPin, CloudSun, CloudRain, CloudSnow, Eye, Gauge, Thermometer, Compass, Sunrise, Sunset, Moon, Leaf, Calendar, BarChart3, TrendingUp, Zap, Activity } from 'lucide-react';
import { WeatherData, WeatherForecast } from '../types';
import { fetchWeatherForecast, fetchWeatherStats } from '../services/geminiService';
import { MOCK_WEATHER_FORECAST, MOCK_WEATHER_STATS } from '../constants';

interface WeatherViewProps {
  weather: WeatherData;
  onBack: () => void;
}

export const WeatherView: React.FC<WeatherViewProps> = ({ weather, onBack }) => {
  const [activeTab, setActiveTab] = useState<'current' | 'forecast' | 'stats'>('current');
  const [forecast, setForecast] = useState<WeatherForecast[]>([]);
  const [stats, setStats] = useState<any>({ monthly: [], yearly: [] });
  const [loading, setLoading] = useState(false);
  
  // Extract coordinates from weather location for API calls
  const [lat, lng] = [40.7128, -74.0060]; // Default to NYC, in real app this would come from geolocation
  
  useEffect(() => {
    if (activeTab === 'forecast' && forecast.length === 0) {
      setLoading(true);
      fetchWeatherForecast(lat, lng).then(data => {
        setForecast(data.length > 0 ? data : MOCK_WEATHER_FORECAST);
        setLoading(false);
      }).catch(() => {
        setForecast(MOCK_WEATHER_FORECAST);
        setLoading(false);
      });
    } else if (activeTab === 'stats' && stats.monthly.length === 0) {
      setLoading(true);
      fetchWeatherStats(lat, lng).then(data => {
        setStats(data.monthly?.length > 0 ? data : MOCK_WEATHER_STATS);
        setLoading(false);
      }).catch(() => {
        setStats(MOCK_WEATHER_STATS);
        setLoading(false);
      });
    }
  }, [activeTab]);
  
  const getWeatherIcon = (iconName: string, size: number = 24) => {
    const name = iconName.toLowerCase();
    if (name.includes('rain')) return <CloudRain size={size} className="text-blue-400" />;
    if (name.includes('snow')) return <CloudSnow size={size} className="text-white" />;
    if (name.includes('cloud') && name.includes('sun')) return <CloudSun size={size} className="text-nexus-orange" />;
    if (name.includes('cloud')) return <Cloud size={size} className="text-gray-400" />;
    return <Sun size={size} className="text-yellow-400" />;
  };

  const getAirQualityColor = (aqi: number) => {
    if (aqi <= 1) return 'text-green-500';
    if (aqi <= 2) return 'text-yellow-500';
    if (aqi <= 3) return 'text-orange-500';
    if (aqi <= 4) return 'text-red-500';
    return 'text-purple-500';
  };

  const getAirQualityLabel = (aqi: number) => {
    if (aqi <= 1) return 'Good';
    if (aqi <= 2) return 'Fair';
    if (aqi <= 3) return 'Moderate';
    if (aqi <= 4) return 'Poor';
    return 'Very Poor';
  };

  return (
    <div className="min-h-screen bg-white dark:bg-nexus-navy pb-20 animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/90 dark:bg-nexus-navy/90 backdrop-blur-xl border-b border-black/5 dark:border-white/5 px-4 h-14 flex items-center">
        <button onClick={onBack} className="p-2 -ml-2 text-nexus-light-text dark:text-white hover:text-nexus-green transition-colors">
          <ArrowLeft size={24} />
        </button>
        <span className="ml-2 font-bold text-lg text-nexus-light-text dark:text-white">Weather Intelligence</span>
      </div>

      {/* Tab Navigation */}
      <div className="px-6 pt-6">
        <div className="flex bg-nexus-light-surface dark:bg-nexus-surface rounded-2xl p-1 mb-6">
          <button
            onClick={() => setActiveTab('current')}
            className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'current'
                ? 'bg-nexus-green text-white shadow-lg'
                : 'text-nexus-light-text dark:text-nexus-muted hover:text-nexus-green'
            }`}
          >
            Current
          </button>
          <button
            onClick={() => setActiveTab('forecast')}
            className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'forecast'
                ? 'bg-nexus-blue text-white shadow-lg'
                : 'text-nexus-light-text dark:text-nexus-muted hover:text-nexus-blue'
            }`}
          >
            7-Day Forecast
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'stats'
                ? 'bg-nexus-purple text-white shadow-lg'
                : 'text-nexus-light-text dark:text-nexus-muted hover:text-nexus-purple'
            }`}
          >
            Statistics
          </button>
        </div>
      </div>

      <div className="px-6">
        {/* Current Weather Tab */}
        {activeTab === 'current' && (
          <>
            {/* Main Weather Card */}
            <div className="bg-gradient-to-br from-nexus-blue via-nexus-purple to-nexus-green rounded-3xl p-8 text-white shadow-2xl mb-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-20">
                {getWeatherIcon(weather.condition, 120)}
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center space-x-2 mb-4 opacity-90">
                  <MapPin size={16} />
                  <span className="text-sm font-medium tracking-wide uppercase">{weather.location}</span>
                </div>
                <div className="text-7xl font-display font-bold mb-2 tracking-tighter">
                  {weather.temp}°
                </div>
                <div className="text-2xl font-medium mb-2">
                  {weather.condition}
                </div>
                <div className="text-sm opacity-80 mb-6">
                  Feels like {weather.feelsLike || weather.temp + 2}°
                </div>
                
                <div className="grid grid-cols-3 gap-6 text-sm font-medium border-t border-white/20 pt-6">
                  <div>
                    <span className="opacity-70 block text-xs mb-1">High</span>
                    <span>{weather.high}°</span>
                  </div>
                  <div>
                    <span className="opacity-70 block text-xs mb-1">Low</span>
                    <span>{weather.low}°</span>
                  </div>
                  <div>
                    <span className="opacity-70 block text-xs mb-1">Wind</span>
                    <span>{weather.wind} km/h {weather.windDirection || 'NW'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Hourly Forecast */}
            <h3 className="text-nexus-light-text dark:text-white font-bold mb-4 px-2 flex items-center">
              <Activity size={20} className="mr-2 text-nexus-green" />
              24-Hour Forecast
            </h3>
            <div className="flex space-x-4 overflow-x-auto no-scrollbar pb-4 mb-8">
              {weather.forecast.slice(0, 12).map((hour: any, idx: number) => (
                <div key={idx} className="flex-shrink-0 w-20 h-40 bg-nexus-light-surface dark:bg-nexus-surface rounded-2xl flex flex-col items-center justify-center border border-black/5 dark:border-white/5 shadow-sm p-3">
                  <span className="text-xs text-nexus-light-muted dark:text-nexus-muted mb-2">{hour.time}</span>
                  <div className="mb-2">
                    {getWeatherIcon(hour.icon || 'sun', 20)}
                  </div>
                  <span className="font-bold text-nexus-light-text dark:text-white text-sm">{hour.temp}°</span>
                  {hour.precipitation > 0 && (
                    <div className="flex items-center mt-1">
                      <Droplets size={10} className="text-blue-400 mr-1" />
                      <span className="text-xs text-blue-400">{hour.precipitation}%</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Detailed Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
              <div className="bg-nexus-light-surface dark:bg-nexus-surface p-5 rounded-2xl border border-black/5 dark:border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <Droplets size={20} className="text-nexus-blue" />
                  <span className="text-xs text-nexus-light-muted dark:text-nexus-muted">Humidity</span>
                </div>
                <div className="text-2xl font-bold text-nexus-light-text dark:text-white">{weather.humidity}%</div>
              </div>

              <div className="bg-nexus-light-surface dark:bg-nexus-surface p-5 rounded-2xl border border-black/5 dark:border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <Gauge size={20} className="text-nexus-purple" />
                  <span className="text-xs text-nexus-light-muted dark:text-nexus-muted">Pressure</span>
                </div>
                <div className="text-2xl font-bold text-nexus-light-text dark:text-white">{weather.pressure || 1013} hPa</div>
              </div>

              <div className="bg-nexus-light-surface dark:bg-nexus-surface p-5 rounded-2xl border border-black/5 dark:border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <Eye size={20} className="text-nexus-orange" />
                  <span className="text-xs text-nexus-light-muted dark:text-nexus-muted">Visibility</span>
                </div>
                <div className="text-2xl font-bold text-nexus-light-text dark:text-white">{weather.visibility || 10} km</div>
              </div>

              <div className="bg-nexus-light-surface dark:bg-nexus-surface p-5 rounded-2xl border border-black/5 dark:border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <Sun size={20} className="text-yellow-500" />
                  <span className="text-xs text-nexus-light-muted dark:text-nexus-muted">UV Index</span>
                </div>
                <div className="text-2xl font-bold text-nexus-light-text dark:text-white">{weather.uvIndex || 7}</div>
              </div>

              <div className="bg-nexus-light-surface dark:bg-nexus-surface p-5 rounded-2xl border border-black/5 dark:border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <Thermometer size={20} className="text-red-500" />
                  <span className="text-xs text-nexus-light-muted dark:text-nexus-muted">Dew Point</span>
                </div>
                <div className="text-2xl font-bold text-nexus-light-text dark:text-white">{weather.dewPoint || 18}°</div>
              </div>

              <div className="bg-nexus-light-surface dark:bg-nexus-surface p-5 rounded-2xl border border-black/5 dark:border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <Leaf size={20} className={getAirQualityColor(weather.airQuality || 2)} />
                  <span className="text-xs text-nexus-light-muted dark:text-nexus-muted">Air Quality</span>
                </div>
                <div className="text-sm font-bold text-nexus-light-text dark:text-white">
                  {getAirQualityLabel(weather.airQuality || 2)}
                </div>
              </div>
            </div>

            {/* Sun & Moon */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-gradient-to-r from-orange-400 to-yellow-500 p-6 rounded-2xl text-white">
                <div className="flex items-center justify-between mb-2">
                  <Sunrise size={24} />
                  <span className="text-sm opacity-90">Sunrise</span>
                </div>
                <div className="text-2xl font-bold">{weather.sunrise || '06:30'}</div>
              </div>
              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 rounded-2xl text-white">
                <div className="flex items-center justify-between mb-2">
                  <Sunset size={24} />
                  <span className="text-sm opacity-90">Sunset</span>
                </div>
                <div className="text-2xl font-bold">{weather.sunset || '18:45'}</div>
              </div>
            </div>
          </>
        )}

        {/* 7-Day Forecast Tab */}
        {activeTab === 'forecast' && (
          <div className="space-y-4">
            <h3 className="text-nexus-light-text dark:text-white font-bold mb-4 px-2 flex items-center">
              <Calendar size={20} className="mr-2 text-nexus-blue" />
              7-Day Weather Forecast
            </h3>
            
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-nexus-blue"></div>
                <span className="ml-3 text-nexus-light-text dark:text-white">Loading forecast...</span>
              </div>
            ) : (
              forecast.map((day, idx) => (
                <div key={idx} className="bg-nexus-light-surface dark:bg-nexus-surface p-4 rounded-2xl border border-black/5 dark:border-white/5 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-nexus-blue/10 flex items-center justify-center">
                      {getWeatherIcon(day.icon, 24)}
                    </div>
                    <div>
                      <div className="font-bold text-nexus-light-text dark:text-white">{day.date}</div>
                      <div className="text-sm text-nexus-light-muted dark:text-nexus-muted">{day.condition}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6 text-right">
                    <div className="flex items-center space-x-2">
                      <Droplets size={16} className="text-blue-400" />
                      <span className="text-sm text-nexus-light-text dark:text-white">{day.precipitation}%</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Wind size={16} className="text-gray-400" />
                      <span className="text-sm text-nexus-light-text dark:text-white">{day.wind} km/h</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-nexus-light-text dark:text-white">{day.high}°</div>
                      <div className="text-sm text-nexus-light-muted dark:text-nexus-muted">{day.low}°</div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Statistics Tab */}
        {activeTab === 'stats' && (
          <div className="space-y-8">
            <h3 className="text-nexus-light-text dark:text-white font-bold mb-4 px-2 flex items-center">
              <BarChart3 size={20} className="mr-2 text-nexus-purple" />
              Weather Analytics
            </h3>
            
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-nexus-purple"></div>
                <span className="ml-3 text-nexus-light-text dark:text-white">Loading statistics...</span>
              </div>
            ) : (
              <>
                {/* Monthly Stats */}
                <div className="bg-nexus-light-surface dark:bg-nexus-surface p-6 rounded-2xl border border-black/5 dark:border-white/5">
                  <h4 className="font-bold text-nexus-light-text dark:text-white mb-4 flex items-center">
                    <TrendingUp size={18} className="mr-2 text-nexus-green" />
                    Monthly Trends (Last 12 Months)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {stats.monthly.slice(0, 6).map((month: any, idx: number) => (
                      <div key={idx} className="bg-white dark:bg-nexus-navy/50 p-4 rounded-xl">
                        <div className="font-bold text-nexus-light-text dark:text-white text-sm mb-2">{month.month}</div>
                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between">
                            <span className="text-nexus-light-muted dark:text-nexus-muted">Avg Temp</span>
                            <span className="text-nexus-light-text dark:text-white font-bold">{month.avgTemp}°C</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-nexus-light-muted dark:text-nexus-muted">Rainfall</span>
                            <span className="text-blue-500 font-bold">{month.rainfall}mm</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-nexus-light-muted dark:text-nexus-muted">Sunny Days</span>
                            <span className="text-yellow-500 font-bold">{month.sunnyDays}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Yearly Stats */}
                <div className="bg-nexus-light-surface dark:bg-nexus-surface p-6 rounded-2xl border border-black/5 dark:border-white/5">
                  <h4 className="font-bold text-nexus-light-text dark:text-white mb-4 flex items-center">
                    <Zap size={18} className="mr-2 text-nexus-orange" />
                    Yearly Overview (Last 5 Years)
                  </h4>
                  <div className="space-y-4">
                    {stats.yearly.slice(0, 3).map((year: any, idx: number) => (
                      <div key={idx} className="bg-white dark:bg-nexus-navy/50 p-4 rounded-xl">
                        <div className="flex items-center justify-between mb-3">
                          <div className="font-bold text-nexus-light-text dark:text-white text-lg">{year.year}</div>
                          <div className="text-sm text-nexus-light-muted dark:text-nexus-muted">Annual Summary</div>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <div className="text-nexus-light-muted dark:text-nexus-muted text-xs">Avg Temperature</div>
                            <div className="font-bold text-nexus-light-text dark:text-white">{year.avgTemp}°C</div>
                          </div>
                          <div>
                            <div className="text-nexus-light-muted dark:text-nexus-muted text-xs">Total Rainfall</div>
                            <div className="font-bold text-blue-500">{year.totalRainfall}mm</div>
                          </div>
                          <div>
                            <div className="text-nexus-light-muted dark:text-nexus-muted text-xs">Highest</div>
                            <div className="font-bold text-red-500">{year.extremeHigh}°C</div>
                          </div>
                          <div>
                            <div className="text-nexus-light-muted dark:text-nexus-muted text-xs">Lowest</div>
                            <div className="font-bold text-blue-600">{year.extremeLow}°C</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};