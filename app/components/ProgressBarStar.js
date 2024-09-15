import ProgressBarClient from "./ProgressBar";

export default function ProgressBarStar({ _total, _count }) {
  return (
    // Progress bar for all stars
    <div>
      {/* 5 star ratings */}
      <div className="mb-2 flex">
        <div className="text-xl font-light text-black">5 Stars</div>
        <ProgressBarClient
          total={_total}
          count={_count.fiveStars}
        ></ProgressBarClient>
      </div>
      {/* 4 star ratings */}
      <div className="mb-2 flex">
        <div className="text-xl font-light text-black">4 Stars</div>
        <ProgressBarClient
          total={_total}
          count={_count.fourStars}
        ></ProgressBarClient>
      </div>
      {/* 3 star ratings */}
      <div className="mb-2 flex">
        <div className="text-xl font-light text-black">3 Stars</div>
        <ProgressBarClient
          total={_total}
          count={_count.threeStars}
        ></ProgressBarClient>
      </div>
      {/* 2 star ratings */}
      <div className="mb-2 flex">
        <div className="text-xl font-light text-black">2 Stars</div>
        <ProgressBarClient
          total={_total}
          count={_count.twoStars}
        ></ProgressBarClient>
      </div>
      {/* 1 star ratings */}
      <div className="mb-2 flex">
        <div className="text-xl font-light text-black">
          1 Star&nbsp;&nbsp;&nbsp;
        </div>
        <ProgressBarClient
          total={_total}
          count={_count.oneStar}
        ></ProgressBarClient>
      </div>
    </div>
  );
}
