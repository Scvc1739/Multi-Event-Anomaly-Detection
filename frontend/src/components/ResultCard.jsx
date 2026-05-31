import React from 'react';
import Card from './Card';
import EventBadge from './EventBadge';
import { MapPin } from 'lucide-react';

const ResultCard = ({ event, confidence, time, location }) => {
    return (
        <Card className="flex flex-col border border-slate-200 shadow-sm hover:shadow-md transition-shadow h-full">
            <div className="flex justify-between items-start mb-4">
                <EventBadge type={event} />
                <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2 py-1 rounded font-semibold">{time}</span>
            </div>
            <div className="mt-auto">
                <h4 className="text-lg font-bold text-slate-800 mb-2">{event} Detected</h4>
                <div className="flex items-center text-sm text-slate-500 mb-4">
                    <MapPin className="w-4 h-4 mr-1 text-slate-400" />
                    {location}
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-2 border border-slate-200">
                    <div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                        style={{ width: `${confidence}%` }}
                    />
                </div>
                <p className="text-xs text-right mt-2 font-black text-slate-700">{confidence}% Match</p>
            </div>
        </Card>
    );
};

export default ResultCard;
