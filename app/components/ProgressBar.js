'use client';
import ProgressBar from "@ramonak/react-progress-bar";

export default function ProgressBarClient({total, count}) {
  return (
    <div className="w-1/6 ml-4">
      <ProgressBar maxCompleted = {total} completed={count} isLabelVisible={false} bgColor={'#000000'} />
    </div>
  );    
}