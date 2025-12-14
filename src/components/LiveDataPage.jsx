import React from 'react';
import { weatherData, cities } from '../data/weatherData';
import { convertTemp, getAQIColor } from '../utils/helpers';

const LiveDataPage = ({ tempUnit }) => {
  return (
    <div className="flex-1 p-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-white text-3xl font-bold mb-6">Live Environmental Data</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cities.map(city => {
            const cityData = weatherData[city];
            return (
              <div key={city} className="bg-gray-800 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow">
                <h3 className="text-white text-xl font-bold mb-4">{city}</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-white/60">Temperature</span>
                    <span className="text-white text-2xl font-bold">
                      {convertTemp(cityData.temp, tempUnit)}°{tempUnit}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/60">Humidity</span>
                    <span className="text-white text-xl">{cityData.humidity}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/60">Visibility</span>
                    <span className="text-white text-xl">{cityData.visibility}km</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/60">Wind Speed</span>
                    <span className="text-white text-xl">{cityData.wind}mph</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/60">AQI</span>
                    <span className={`text-white text-xl font-bold px-3 py-1 rounded-lg ${getAQIColor(cityData.aqi)}`}>
                      {cityData.aqi}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LiveDataPage;