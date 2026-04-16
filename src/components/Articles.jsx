import React, { useEffect, useState } from "react";
import { fetchData } from "../services/api";
import "../styles/Articles.css";

const Articles = () => {
    const [article, setArticle] = useState([]);
    const [selectedTag, setSelectedTag] = useState("");
    const [selectedDate, setSelectedDate] = useState("");

    useEffect(() => {
        fetchData().then(data => {
            setArticle(data.articles);
        });
    }, []);


    const getTagLabel = (tag) => tag?.title || tag?.split(":")[1];


    const allTags = Array.from(
        new Set(
            article.flatMap(a =>
                a.tags?.map(tag => getTagLabel(tag))
            )
        )
    );


    const sortedArticles = [...article].sort(
        (a, b) => new Date(b.publishDate) - new Date(a.publishDate)
    );


    const filteredArticles = sortedArticles.filter((art) => {
        const tagMatch =
            !selectedTag ||
            art.tags?.some(tag => getTagLabel(tag) === selectedTag);

        const dateMatch =
            !selectedDate ||
            new Date(art.publishDate).toISOString().slice(0, 10) === selectedDate;

        return tagMatch && dateMatch;
    });

    return (
        <div className="articles-container">
           <h2 className="articles-heading">Articles</h2>
            <div className="filter-bar">

                <select
                    value={selectedTag}
                    onChange={(e) => setSelectedTag(e.target.value)}
                >
                    <option value="">All</option>

                    {allTags.map((tag, i) => (
                        <option key={i} value={tag}>
                            {tag}
                        </option>
                    ))}
                </select>

                <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                />
            </div>
            {filteredArticles.map((art, index) => (
                <div className="article-card" key={index}>

                    <div className="article-title">{art.title}</div>

                    <div className="article-date">{art.publishDate}</div>

                    {/* ✅ TAGS */}
                    <div className="article-tags">
                        {art.tags?.map((tag, i) => (
                            <span key={i}>#{getTagLabel(tag)}</span>
                        ))}
                    </div>

                    {/* ABSTRACT */}
                    <p className="article-abstract">
                        {art.abstract?.plaintext}
                    </p>

                    {/* DESCRIPTION */}
                    <p className="article-description">
                        {art.description?.plaintext}
                    </p>

                    {art.author && (
                        <div className="author-section">

                            {/* {art.author.profileImage?._path && (
                                <img
                                    src={`http://localhost:4502${art.author.profileImage._path}`}
                                    alt="author"
                                    className="author-image"
                                />
                            )} */}

                            <div>
                                <div className="author-name">{art.author.name}</div>
                                <div className="author-bio">
                                    {art.author.bio?.plaintext}
                                </div>
                            </div>

                        </div>
                    )}

                </div>
            ))}
        </div>
    );
};

export default Articles; 