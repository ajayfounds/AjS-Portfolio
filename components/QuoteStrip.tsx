/* The quote between the credits and the first section: words on the left, portrait on the right.
   One component for AutoPay, Uber, IRCTC, MakeMyTrip and Zomato; each page's own font comes through. */
export default function QuoteStrip() {
  return (
    <figure className="qs">
      <div className="qs__say">
        <p className="qs__k">Quote</p>
        <blockquote className="qs__q">
          <p>“If I had 60 minutes to solve a problem, I’d spend 55 minutes defining it and 5 minutes solving it”</p>
        </blockquote>
        <figcaption className="qs__by">— Albert Einstein</figcaption>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="qs__face" src="/case/shared/einstein.jpg" width={500} height={667} alt="Portrait of Albert Einstein, 1947" decoding="async" />
    </figure>
  );
}
