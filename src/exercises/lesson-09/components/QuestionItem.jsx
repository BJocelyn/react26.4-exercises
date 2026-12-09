import { useContext, useState } from 'react';
import { SurveyContext } from '../SurveyContext';
import { QUESTION_TYPES } from '../surveyReducer';
import styles from '../StudentWork.module.css';

// Question Item Component
export function QuestionItem({ question }) {
  const { state, dispatch } = useContext(SurveyContext);

  const [workingText, setWorkingText] = useState(question.question);
  const [workingOptions, setWorkingOptions] = useState([...question.options]);

  const isEditing = state.ui.editingQuestionId === question.id;

  const formatQuestionType = (type) => {
    return type
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join('-');
  };

  // Start editing or cancel editing
  const handleEdit = () => {
    if (isEditing) {
      handleCancel();
    } else {
      setWorkingText(question.question);
      setWorkingOptions([...question.options]);

      dispatch({
        type: 'SET_EDITING_QUESTION',
        payload: { questionId: question.id },
      });
    }
  };

  // Cancel editing and restore original question text
  const handleCancel = () => {
    setWorkingText(question.question);
    setWorkingOptions([...question.options]);

    dispatch({
      type: 'SET_EDITING_QUESTION',
      payload: { questionId: null },
    });
  };

  // Save question text
  const handleSave = () => {
    if (!workingText.trim()) return;

    dispatch({
      type: 'UPDATE_QUESTION_TEXT',
      payload: {
        id: question.id,
        newText: workingText.trim(),
      },
    });

    dispatch({
      type: 'SET_EDITING_QUESTION',
      payload: { questionId: null },
    });
  };

  // Delete question
  const handleDelete = () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this question?'
    );

    if (confirmed) {
      dispatch({
        type: 'DELETE_QUESTION',
        payload: { id: question.id },
      });
    }
  };

  // Update an option's local input value
  const handleOptionChange = (index, value) => {
    setWorkingOptions((previousOptions) =>
      previousOptions.map((option, i) => (i === index ? value : option))
    );
  };

  // Save an option
  const handleOptionSave = (index) => {
    const newText = workingOptions[index].trim();

    if (!newText) return;

    dispatch({
      type: 'UPDATE_OPTION_TEXT',
      payload: {
        questionId: question.id,
        optionIndex: index,
        newText,
      },
    });
  };

  // Delete an option, keeping at least two
  const handleOptionDelete = (index) => {
    if (question.options.length <= 2) return;

    dispatch({
      type: 'DELETE_OPTION_FROM_QUESTION',
      payload: {
        questionId: question.id,
        optionIndex: index,
      },
    });

    setWorkingOptions((previousOptions) =>
      previousOptions.filter((_, i) => i !== index)
    );
  };

  // Add a new option
  const handleAddOption = () => {
    const optionText = window.prompt('Enter the new answer option:');

    if (!optionText || !optionText.trim()) return;

    const newOption = optionText.trim();

    dispatch({
      type: 'ADD_OPTION_TO_QUESTION',
      payload: {
        questionId: question.id,
        optionText: newOption,
      },
    });

    setWorkingOptions((previousOptions) => [...previousOptions, newOption]);
  };

  return (
    <div className={styles['question-item']}>
      <div className={styles['question-header']}>
        <span className={styles['question-type']}>
          Question Type: {formatQuestionType(question.type)}
        </span>

        <div className={styles['question-actions']}>
          <button
            type="button"
            className={styles['edit-btn']}
            onClick={handleEdit}
          >
            {isEditing ? 'Cancel' : 'Edit'}
          </button>

          <button
            type="button"
            className={styles['delete-btn']}
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      </div>

      <div className={styles['question-content']}>
        {isEditing ? (
          <div>
            <input
              type="text"
              value={workingText}
              onChange={(e) => setWorkingText(e.target.value)}
              className={styles['question-input']}
            />

            <button
              type="button"
              className={styles['save-btn']}
              onClick={handleSave}
              disabled={!workingText.trim()}
            >
              Save
            </button>

            <button
              type="button"
              className={styles['edit-btn']}
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        ) : (
          <h3>{question.question}</h3>
        )}
      </div>

      {question.type === QUESTION_TYPES.MULTIPLE_CHOICE && (
        <div className={styles['options-section']}>
          <h4>Answer Options:</h4>

          <ul>
            {question.options.map((option, index) => (
              <li key={index} className={styles['option-item']}>
                {isEditing ? (
                  <>
                    <input
                      type="text"
                      value={workingOptions[index] ?? option}
                      onChange={(e) =>
                        handleOptionChange(index, e.target.value)
                      }
                      className={styles['option-input']}
                    />

                    <button
                      type="button"
                      className={styles['option-edit-btn']}
                      onClick={() => handleOptionSave(index)}
                      disabled={!workingOptions[index]?.trim()}
                    >
                      Save
                    </button>

                    <button
                      type="button"
                      className={styles['option-delete-btn']}
                      onClick={() => handleOptionDelete(index)}
                      disabled={question.options.length <= 2}
                    >
                      Delete
                    </button>
                  </>
                ) : (
                  <span className={styles['option-text']}>{option}</span>
                )}
              </li>
            ))}
          </ul>

          {isEditing && (
            <button
              type="button"
              className={styles['add-option-btn']}
              onClick={handleAddOption}
            >
              + Add Option
            </button>
          )}
        </div>
      )}
    </div>
  );
}
