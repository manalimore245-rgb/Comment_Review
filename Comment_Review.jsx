import React, { useRef, useState } from "react";
import "./Comment_Review.css";
export default function Comment_Review() {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
  const [reviews, setReviews] = useState([
    {
      name: "David Miller",
      role: "Lead Software Engineer",
      comment:
        "A true game-changer for designers who want speed and quality together.Absolutely love UI Blox! The clean design and ease of use are unmatched. It feels very premium and thoughtfully designed.A true game-changer for designers who want speed and quality together.Absolutely love UI Blox! The clean design and ease of use are unmatched. It feels very premium and thoughtfully designed",
      img: "https://randomuser.me/api/portraits/men/75.jpg",
      rating: 5,
    },
    {
      name: "Jillie Bernard",
      role: "Founder & CEO",
      comment:
        "UI Blox has revolutionized my design process. It’s intuitive, powerful, and saves me so much time by letting me focus on creativity instead of repetitive tasks.",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
      rating: 5,
    },
    {
      name: "David Miller",
      role: "Lead Software Engineer",
      comment:
        "The best UI kit I’ve ever used for Framer. Clean, flexible, and extremely well structured.",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 5,
    },
    {
      name: "Jillie Bernard",
      role: "Director of Sales",
      comment:
        "Absolutely love UI Blox! The clean design and ease of use are unmatched. It feels very premium and thoughtfully designed.",
      img: "https://randomuser.me/api/portraits/women/68.jpg",
      rating: 5,
    },
    {
      name: "David Miller",
      role: "Lead Software Engineer",
      comment:
        "A true game-changer for designers who want speed and quality together.",
      img: "https://randomuser.me/api/portraits/men/75.jpg",
      rating: 5,
    },
    {
      name: "David Miller",
      role: "Lead Software Engineer",
      comment:
        "A true game-changer for designers who want speed and quality together.A true game-changer for designers who want speed and quality together.Absolutely love UI Blox! The clean design and ease of use are unmatched. It feels very premium and thoughtfully designed",
      img: "https://randomuser.me/api/portraits/men/75.jpg",
      rating: 5,
    },
  ]);

  const imgRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();

    if (!rating) return alert("Please select rating");

    const newReview = {
      name,
      comment,
      rating,
      img: imgRef.current.value,
    };

    setReviews([newReview, ...reviews]);

    setName("");
    setComment("");
    setRating(0);
    imgRef.current.value = "";
  }

  return (
    <div className="page">
      <h1 className="title">Customer Reviews</h1>

      <form className="review-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input type="text" placeholder="Profile Image URL" ref={imgRef} />

        <textarea
          placeholder="Write your review"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
        />

        <div className="rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              onClick={() => setRating(star)}
              className={rating >= star ? "active" : ""}
            >
              ★
            </span>
          ))}
        </div>

        <button type="submit">Submit Review</button>
      </form>

      <div className="review-wall">
        {reviews.map((rev, index) => (
          <div className="review-glass" key={index}>
            <div className="user">
              <img src={rev.img} alt={rev.name} />
              <div>
                <h4>{rev.name}</h4>
                <span>{"★".repeat(rev.rating)}</span>
              </div>
            </div>
            <p>“{rev.comment}”</p>
          </div>
        ))}
      </div>
    </div>
  );
}
