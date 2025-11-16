import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import GameLayout from '../common/GameLayout';
import { speechService } from '../../services/SpeechService';
import { stories } from '../../data/stories';
import { Story } from '../../data/types';
import PlaceholderSvg from '../common/PlaceholderSvg';
import '../../styles/StoryViewer.css';

const StoryViewer: React.FC = () => {
  const { gameId: storyId } = useParams<{ gameId: string }>();
  const navigate = useNavigate();
  const [story, setStory] = useState<Story | null>(null);
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    const foundStory = stories.find(s => s.id === storyId);
    if (foundStory) {
      setStory(foundStory);
      setCurrentPage(0);
      speechService.speak(`Let's read the story: ${foundStory.title}`);
    } else {
      // Handle story not found
    }
  }, [storyId]);

  const handleWordClick = (word: string) => {
    speechService.speak(word);
  };

  const goToNextPage = () => {
    if (story && currentPage < story.pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleComprehensionAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      speechService.speak('Correct!');
      setTimeout(goToNextPage, 1500);
    } else {
      speechService.speak('Try again!');
    }
  };

  const page = story?.pages[currentPage];

  if (!story || !page) {
    return <div>Loading story...</div>;
  }

  return (
    <GameLayout onReplayAudio={() => page && speechService.speak(page.sentence)}>
      <div className="story-viewer">
        <div className="story-page">
          <div className="illustration-container">
            <PlaceholderSvg />
          </div>
          <p className="sentence">
            {page.sentence.split(' ').map((word, i) => (
              <span key={i} className="word" onClick={() => handleWordClick(word)}>
                {word}{' '}
              </span>
            ))}
          </p>
          <div className="story-navigation">
            <button onClick={goToPrevPage} disabled={currentPage === 0}>Previous</button>
            <button onClick={goToNextPage} disabled={currentPage === story.pages.length - 1}>Next</button>
          </div>
          {page.comprehensionQuestion && (
            <div className="comprehension-question">
              <p className="question-text">{page.comprehensionQuestion.questionText}</p>
              <div className="options">
                {page.comprehensionQuestion.options.map((opt, i) => (
                  <div key={i} className="option-card" onClick={() => handleComprehensionAnswer(opt.isCorrect)}>
                    <PlaceholderSvg />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </GameLayout>
  );
};

export default StoryViewer;
