import { useEffect, useMemo, useState } from "react";
import "./App.css";

const SITE_PASSWORD = "8/1/2008";

function TypingText({ text, speed = 35, className = "" }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    setDisplayed("");

    const interval = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <p className={className}>{displayed}</p>;
}

export default function App() {
  const [enteredPassword, setEnteredPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showLoader, setShowLoader] = useState(true);
  const [counter, setCounter] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const content = useMemo(
    () => ({
      heroName: "حبيبة ❤",
      heroSub: "بحبها أوي وعهد الله ♥",
      heroText:
        "حبيبة، من يوم ما دخلتي حياتي وكل حاجة بقت أهدى وأجمل وأحن. وجودك فرق معايا بجد، وبقيتي النور اللي بينوّر أيامي، والراحة اللي قلبي بيدور عليها. أنا بحبك حب كبير أوي، حب صادق ونضيف، وكل يوم بيعدي عليا بيخليني أتأكد إنك أجمل نعمة وأحلى رزق من ربنا ♥",
      meetTitle: "تاريخ لقانا الذي لا يُنسى ❤",
      meetDate: "2026/3/21",
      timerTitle: "من يوم 2026/3/21 ❤",
      timerText:
        "كل التواريخ ممكن تتنسي، إلا تاريخ لقانا... 2026/3/21. اليوم اللي بدأ فيه أجمل إحساس، واليوم اللي بقى محفور في قلبي للأبد. من اللحظة دي وأنا حاسس إن حياتي بقت ليها معنى أجمل لأن فيها حبيبة ♥",
      longMessage:
        "حبيبة، إنتي مش مجرد بنت بحبها، إنتي الحكاية كلها. إنتي السكينة بعد الزحمة، والونس بعد الوحدة، والضحكة اللي بترجعلي روحي من أول وجديد. مع كل كلمة بينا، وكل لحظة، وكل نظرة، أنا بكتشف إن قلبي اختارك من غير تردد. بحبك حب ملوش آخر، حب فيه أمان وصدق وشوق وامتنان. وعهد الله إني أفضل شايلك في قلبي، مقدرك، ومعتبر وجودك أغلى من أي حاجة في الدنيا. إنتي عندي مش مجرد اسم، إنتي إحساس كامل، وطن، حضن، حياة، وفرحة كبيرة أوي ♥",
      cuteText:
        "يا أجمل حبيبة في الدنيا كلها… الموقع ده معمول ليكي إنتي وبس يا حبيبتي ❤",
      footerText: "حبيبة ❤ بحبك أوي وعهد الله ♥",
    }),
    []
  );

 const memoryCards = useMemo(
  () => [
    {
      id: 1,
      title: "حبيبة من أول لقاء",
      image: "/1.jpg",
      date: "2026/3/21",
      text: "من أول يوم شفتك فيه، وأنا قلبي اتأكد إنك أجمل حاجة ممكن تحصل في العمر كله ❤",
    },
    {
      id: 2,
      title: "حبيبة وراحة قلبي",
      image: "/2.jpg",
      date: "ذكرى لا تُنسى",
      text: "حبيبة، وجودك بيطمني وبيخليني أحس إن الدنيا لسه فيها خير وجمال وراحة ♥",
    },
    {
      id: 3,
      title: "بحبها أوي",
      image: "/3.jpg",
      date: "أحلى إحساس",
      text: "بحبك أوي يا حبيبة، وكل يوم بيعدي عليا بيكبر حبك جوايا أكتر وأكتر ❤",
    },
    {
      id: 4,
      title: "عهد الله",
      image: "/4.jpg",
      date: "وعد من قلبي",
      text: "وعهد الله يا حبيبة إنك تفضلي أغلى حد في قلبي، وأجمل نعمة في حياتي ♥",
    },
    {
      id: 5,
      title: "أحلى ضحكة",
      image: "/5.jpg",
      date: "ذكرى جميلة",
      text: "ضحكتك يا حبيبة كفاية تغيّر يوم كامل وتخلّي الدنيا كلها أحنّ وأجمل ❤",
    },
    {
      id: 6,
      title: "نور حياتي",
      image: "/6.jpg",
      date: "لحظة مميزة",
      text: "إنتي النور اللي دخل حياتي وخلّى كل حاجة في قلبي أهدى وأوضح وأجمل ♥",
    },
    {
      id: 7,
      title: "حبيبة وبس",
      image: "/7.jpg",
      date: "من القلب",
      text: "مهما شوفت ومهما عديت، قلبي اختارك إنتي وبس يا حبيبة ❤",
    },
    {
      id: 8,
      title: "أجمل نصيب",
      image: "/8.jpg",
      date: "أحلى قدر",
      text: "إنتي أجمل نصيب وأحلى رزق، والنعمة اللي بشكر ربنا عليها كل يوم ♥",
    },
    {
      id: 9,
      title: "قربك أمان",
      image: "/9.jpg",
      date: "إحساس صادق",
      text: "قربك راحة، وكلامك طمأنينة، ووجودك أمان كبير لقلبي يا حبيبة ❤",
    },
    {
      id: 10,
      title: "كل العمر ليكي 8/1/2008 ❤",
      image: "/10.jpg",
      date: "بحبك أوي",
      text: "بحبك أوي يا حبيبة، ولو ليا عمر كامل أحب فيه، هيبقى كله ليكي إنتي وبس ♥",
    },
  ],
  []
);
  const timelineItems = useMemo(
    () => [
      {
        title: "أول لقاء",
        date: "2026/3/21",
        text: "اليوم اللي مستحيل أنساه، اليوم اللي بدأت فيه أجمل حكاية مع حبيبة.",
      },
      {
        title: "أول إحساس مختلف",
        date: "بعد لقانا",
        text: "من بعد اليوم ده وأنا حاسس إن قلبي بقى متعلق بيكي بطريقة مميزة جدًا.",
      },
      {
        title: "بداية حب كبير",
        date: "ومكمل",
        text: "كل يوم بيثبتلي إن حبيبة هي أجمل اختيار وأحلى نصيب.",
      },
      {
        title: "حب ملوش آخر",
        date: "كل يوم",
        text: "ومع كل يوم جديد، بحبك أكتر وبتوحشيني أكتر يا حبيبة ❤",
      },
    ],
    []
  );

  const cuteFacts = useMemo(
    () => [
      { title: "أجمل اسم", value: "حبيبة" },
      { title: "مستوى الحب", value: "∞" },
      { title: "أحلى تاريخ", value: "2026/3/21" },
      { title: "مكان الأمان", value: "مع حبيبة" },
    ],
    []
  );

  const reasons = useMemo(
    () => [
      "اسمك",
      "ضحكتك",
      "طيبتك",
      "حنانك",
      "وجودك",
      "كلامك",
      "ملامحك",
      "قلبك",
    ],
    []
  );

  useEffect(() => {
    const timeout = setTimeout(() => setShowLoader(false), 2200);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const startDate = new Date("2026-03-21T00:00:00");

    const updateCounter = () => {
      const now = new Date().getTime();
      const start = startDate.getTime();
      const difference = now - start;

      if (difference <= 0) {
        setCounter({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setCounter({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isUnlocked) return;

    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    const playAudio = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    playAudio();
  }, [isUnlocked]);

  const handleUnlock = async (e) => {
    e.preventDefault();

    if (enteredPassword === SITE_PASSWORD) {
      setIsUnlocked(true);
      setError("");

      setTimeout(async () => {
        const audio = document.getElementById("loveAudio");
        if (!audio) return;
        try {
          await audio.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }, 250);
    } else {
      setError("الباسورد غلط يا حبيبة ❤");
    }
  };

  const toggleMusic = async () => {
    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  if (showLoader) {
    return (
      <div className="loader-page" dir="rtl">
        <div className="loader-hearts">
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
        </div>
        <div className="loader-circle"></div>
        <h1>جارِ تجهيز أجمل مفاجأة لحبيبة ❤</h1>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="password-page" dir="rtl">
        <audio id="loveAudio" loop preload="auto">
          <source src="/love.mp3" type="audio/mpeg" />
        </audio>

        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>

        <div className="floating-hearts" aria-hidden="true">
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
        </div>

        <div className="password-card glass">
          <div className="password-top-image">
            <img src="/profile.jpg" alt="حبيبة" />
            <div className="password-image-overlay"></div>
          </div>

          <div className="lock-icon">🔐</div>
          <div className="cute-badge">💖 خاص بحبيبة</div>

          <h1>اكتبي كلمة السر يا حبيبة ❤</h1>

          <p className="password-subtext">
            الموقع ده معمول مخصوص ليكي يا حبيبة، ومش هيفتح غير بكلمة السر
            اللي مرتبطة بأجمل تاريخ في قلبي ♥
          </p>

          <form onSubmit={handleUnlock} className="password-form">
            <input
              type="password"
              placeholder="اكتبي كلمة السر هنا"
              value={enteredPassword}
              onChange={(e) => setEnteredPassword(e.target.value)}
            />
            <button type="submit">دخول لحكاية حبيبة ❤</button>
          </form>

          {error && <div className="error-text">{error}</div>}
        </div>
      </div>
    );
  }

  return (
    <div className="page" dir="rtl">
      <audio id="loveAudio" loop preload="auto">
        <source src="/love.mp3" type="audio/mpeg" />
      </audio>

      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>

      <div className="floating-hearts" aria-hidden="true">
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
      </div>

      <main className="container">
        <section className="hero-banner glass">
          <div className="hero-banner-text">
            <span className="small-badge">✨ حبيبة وبس</span>
            <h1>
              {content.heroName}
              <span>{content.heroSub}</span>
            </h1>
            <TypingText text={content.cuteText} className="typing-line" />
            <p>{content.heroText}</p>

            <div className="top-actions">
              <button className="btn btn-primary" onClick={toggleMusic}>
                {isPlaying ? "إيقاف الأغنية" : "تشغيل الأغنية"}
              </button>

              <button
                className="btn btn-secondary"
                onClick={() =>
                  document
                    .getElementById("counterSection")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                انزلي تحت يا حبيبة
              </button>
            </div>
          </div>

          <div className="hero-banner-image">
            <img src="/profile.jpg" alt="حبيبة" />
            <div className="hero-banner-overlay"></div>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card glass">
            <strong>{counter.days}</strong>
            <span>يوم من حب حبيبة</span>
          </div>
          <div className="stat-card glass cute-counter-card">
            <div className="pulse-ring"></div>
            <strong>{counter.hours}</strong>
            <span>ساعة قرب</span>
          </div>
          <div className="stat-card glass">
            <strong>{memoryCards.length}</strong>
            <span>ذكريات حبيبة</span>
          </div>
          <div className="stat-card glass">
            <strong>∞</strong>
            <span>حب لحبيبة</span>
          </div>
        </section>

        <section className="cute-facts-grid">
          {cuteFacts.map((item, index) => (
            <div className="cute-fact-card glass" key={index}>
              <h4>{item.title}</h4>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>

        <section className="full-cover-section glass">
          <div className="full-cover-image">
            <img src="/profile.jpg" alt="حبيبة" />
            <div className="full-cover-overlay"></div>
          </div>

          <div className="full-cover-content">
            <div className="scene-pill">{content.meetTitle}</div>
            <div className="scene-date">{content.meetDate}</div>
            <h2>{content.heroName}</h2>
            <h3>{content.heroSub}</h3>
            <p>{content.heroText}</p>
          </div>
        </section>

        <section className="huge-counter-section glass" id="counterSection">
          <span className="small-badge">⏳ عداد حب حبيبة</span>
          <h2>{content.timerTitle}</h2>
          <p>{content.timerText}</p>

          <div className="huge-counter-grid">
            <div className="huge-counter-box animated-counter">
              <strong>{counter.days}</strong>
              <span>يوم</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.hours}</strong>
              <span>ساعة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.minutes}</strong>
              <span>دقيقة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.seconds}</strong>
              <span>ثانية</span>
            </div>
          </div>

          <div className="music-mini-bar giant-music-bar">
            <div className="music-mini-left">
              <div className={`disc ${isPlaying ? "spin" : ""}`}>🎵</div>
              <div>
                <strong>أغنية حبيبة</strong>
                <small>هتشتغل لو المتصفح سمح</small>
              </div>
            </div>

            <button className="mini-play-btn" onClick={toggleMusic}>
              {isPlaying ? "Pause" : "Play"}
            </button>
          </div>
        </section>

        <section className="wide-message glass">
          <span className="small-badge">💌 رسالة كبيرة لحبيبة</span>
          <h2>كل الكلام ده ليكي يا حبيبة</h2>
          <p>{content.longMessage}</p>
        </section>

        <section className="love-columns">
          <div className="love-column-card glass">
            <h3>حاجات بحبها في حبيبة</h3>
            <ul>
              {reasons.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="love-column-card glass">
            <h3>أنا لما بكون مع حبيبة</h3>
            <ul>
              <li>مرتاح</li>
              <li>مبسوط</li>
              <li>مطمّن</li>
              <li>قلبي هادي</li>
              <li>بضحك من قلبي</li>
              <li>حاسس بالأمان</li>
              <li>فخور إنك في حياتي</li>
            </ul>
          </div>
        </section>

        <section className="timeline-section glass">
          <div className="section-head">
            <h3>Timeline حكاية حبيبة</h3>
            <p>ترتيب بسيط للحظات اللي خلت قلبي يتعلق بيكي</p>
          </div>

          <div className="timeline-list">
            {timelineItems.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <small>{item.date}</small>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="reels-section glass">
          <div className="section-head slider-head">
            <div>
              <h3>كروت حبيبة المتحركة</h3>
              <p>كل صورة شايلة ذكرى وكلام من قلبي ليكي</p>
            </div>

            <div className="slider-buttons">
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: 360, behavior: "smooth" });
                }}
              >
                ←
              </button>
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: -360, behavior: "smooth" });
                }}
              >
                →
              </button>
            </div>
          </div>

          <div className="cards-slider" id="cardsSlider">
            {memoryCards.map((card, index) => (
              <button
                key={card.id}
                className="animated-text-card slider-card"
                onClick={() => setSelectedCard(card)}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="animated-card-image">
                  <img src={card.image} alt={card.title} />
                </div>

                <div className="animated-card-body">
                  <small>{card.date}</small>
                  <h4>{card.title}</h4>
                  <p>{card.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="big-quotes-section glass">
          <div className="quote-box">
            “حبيبة… من يوم لقانا وأنا قلبي اختارك من بين الدنيا كلها ❤”
          </div>
          <div className="quote-box">
            “كل التواريخ قابلة للنسيان، إلا 2026/3/21 لأنه يوم حبيبة ♥”
          </div>
          <div className="quote-box">
            “بحبها أوي وعهد الله… وهفضل أحبها بكل قلبي ❤”
          </div>
        </section>

        <section className="gallery-grid-section glass">
          <div className="section-head">
            <h3>جاليري حبيبة</h3>
            <p>صور أكتر، حب أكتر، وذكريات أجمل</p>
          </div>

          <div className="big-gallery-grid">
            {memoryCards.map((item) => (
              <button
                key={item.id}
                className="big-gallery-card"
                onClick={() => setSelectedCard(item)}
              >
                <img src={item.image} alt={item.title} />
                <div className="big-gallery-overlay">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="extra-love-section glass">
          <div className="extra-love-card glass">
            <h3>حبيبة غيرت كل حاجة</h3>
            <p>
              وجودك خلّى الدنيا أهدى، والروح أخف، والقلب مطمّن بطريقة عمري ما
              حسيتها قبل كده ❤
            </p>
          </div>
          <div className="extra-love-card glass">
            <h3>حبيبة في القلب</h3>
            <p>
              إنتي ساكنة في قلبي بشكل مميز جدًا، وكل نبضة جواه بتقول اسمك يا
              حبيبة ♥
            </p>
          </div>
          <div className="extra-love-card glass">
            <h3>عهد الله</h3>
            <p>
              بحبها أوي وعهد الله، وهفضل شايل حبها جوايا بكل صدق ووفاء طول العمر
              ❤
            </p>
          </div>
        </section>

        <section className="final-cute-section glass">
          <h2>وفي الآخر يا حبيبة…</h2>
          <p>
            إنتي أجمل اسم، وأجمل إحساس، وأجمل نصيب. كل حاجة حلوة جوايا بتقول
            إنك أنتي السبب. بحبك أوي يا حبيبة ❤
          </p>
        </section>

        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </main>

      {selectedCard && (
        <div className="modal" onClick={() => setSelectedCard(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedCard(null)}>
              ×
            </button>

            <div className="modal-image">
              <img src={selectedCard.image} alt={selectedCard.title} />
            </div>

            <div className="modal-content">
              <span className="modal-chip">💌 ذكرى من حبيبة</span>
              <small>{selectedCard.date || "ذكرى جميلة"}</small>
              <h3>{selectedCard.title}</h3>
              <p>{selectedCard.text}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}