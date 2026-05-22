"use client";

import { useState } from "react";
import StoryImage from "./StoryImage";

const BG_IMAGE = "https://s3.ams.com.kh/infotainment/2021/10/01_VANNA_YEATRA_COVER_4447px-X-1000px_OCT-11-scaled.jpg";
const POSTER_IMAGE = "https://s3.ams.com.kh/infotainment/2021/10/04_Vanayatra-profile-300x450.jpg";
const VIMEO_SRC = "https://player.vimeo.com/video/809601446?autoplay=1&dnt=1&app_id=122963";
const PROGRAM_HREF = "/program/vanna-yeatra";

const DESCRIPTION = `វនយាត្រា ជាកម្មវិធីកំសាន្តបែបដំណើរកំសាន្តផ្សងព្រេងរវាងតួអង្គ ២ នាក់ ដែលពួកគាត់បានទទួលបេសកកម្ម
ក្នុងការរុករកស្វែងរក ធ្វើដំណើរឆ្ពោះទៅកាន់តំបន់ធម្មជាតិ ដ៏ស្រស់ស្អាតជាច្រើន ទូទាំងប្រទេសកម្ពុជា។`;

export default function VanayeatraSection() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section
        className="section-featured-movie dark vanayeatra"
        style={{ backgroundImage: `url(${BG_IMAGE})` }}
      >
        <div className="container">
          <div className="section-featured-movie__inner">
            <div className="featured-movie__content">
              <div className="movie__poster">
                <a href={PROGRAM_HREF} className="movie__poster-link">
                  <StoryImage
                    src={POSTER_IMAGE}
                    alt="វនយាត្រា"
                    className="movie__poster-image"
                  />
                </a>
              </div>

              <div className="movie__body">
                <div className="movie__meta">
                  <span className="movie__meta--release-year">2023</span>
                </div>
                <a href={PROGRAM_HREF}>
                  <h3 className="movie__title">វនយាត្រា</h3>
                </a>
                <div className="movie__short-description">
                  <p>{DESCRIPTION}</p>
                </div>
                <div className="movie__actions">
                  <a href={PROGRAM_HREF} className="movie-actions--watch">
                    ទស្សនាឥឡូវនេះ
                  </a>
                  <a href={PROGRAM_HREF} className="movie-actions--playlist">
                    + Playlist
                  </a>
                </div>
              </div>
            </div>

            <div className="featured-movie__action">
              <button
                type="button"
                className="featured-movie__play-btn"
                aria-label="Play trailer"
                onClick={() => setOpen(true)}
              >
                <span className="featured-movie__play-icon" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {open ? (
        <div
          className="featured-movie-modal"
          role="dialog"
          aria-modal="true"
          aria-label="វនយាត្រា trailer"
          onClick={() => setOpen(false)}
        >
          <div className="featured-movie-modal__box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="featured-movie-modal__close"
              aria-label="Close"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>
            <iframe
              src={VIMEO_SRC}
              width="480"
              height="270"
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="VanaYeatra Promo"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
