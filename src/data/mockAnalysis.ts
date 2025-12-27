import type { AnalysisResult } from '@/types/education';

export const mockAnalysisResult: AnalysisResult = {
  summary: {
    short: "This video covers the fundamentals of machine learning, explaining supervised and unsupervised learning paradigms, key algorithms like linear regression and decision trees, and practical applications in real-world scenarios.",
    medium: `Machine learning is a subset of artificial intelligence that enables computers to learn from data without being explicitly programmed. The video distinguishes between supervised learning (where models learn from labeled data) and unsupervised learning (where patterns are discovered in unlabeled data).

Key algorithms discussed include linear regression for continuous predictions, decision trees for classification tasks, and clustering methods like K-means. The presenter emphasizes the importance of data preprocessing, feature selection, and model evaluation metrics such as accuracy, precision, and recall. Practical applications ranging from email spam detection to medical diagnosis are explored to demonstrate real-world relevance.`,
    detailed: [
      {
        section: "Introduction to Machine Learning",
        content: "The video begins by defining machine learning as a field of study that gives computers the ability to learn without being explicitly programmed. It highlights the difference between traditional programming (explicit rules) and ML approaches (learning from data patterns)."
      },
      {
        section: "Types of Machine Learning",
        content: "Two main paradigms are explained: Supervised learning uses labeled training data to make predictions (classification and regression), while unsupervised learning finds hidden patterns in unlabeled data (clustering and dimensionality reduction)."
      },
      {
        section: "Key Algorithms Explained",
        content: "Linear regression is introduced for predicting continuous values. Decision trees are explained for both classification and regression tasks. The concept of splitting data based on features to maximize information gain is discussed in detail."
      },
      {
        section: "Model Evaluation and Metrics",
        content: "The importance of splitting data into training and test sets is emphasized. Metrics like accuracy, precision, recall, F1-score, and confusion matrix are explained with examples showing when each metric is most appropriate."
      },
      {
        section: "Real-World Applications",
        content: "Practical applications include spam email detection, medical diagnosis systems, recommendation engines, and fraud detection. Each example demonstrates how ML concepts translate to solving actual problems."
      }
    ]
  },
  topics: [
    {
      id: "1",
      timestamp: "0:00 - 2:30",
      title: "What is Machine Learning?",
      explanation: "Introduction to the concept of machine learning and how it differs from traditional programming approaches.",
      insight: "ML enables computers to improve through experience rather than following explicit instructions."
    },
    {
      id: "2",
      timestamp: "2:31 - 8:15",
      title: "Supervised vs Unsupervised Learning",
      explanation: "Detailed comparison of the two main learning paradigms with examples of each approach.",
      insight: "Choose supervised learning when you have labeled data; use unsupervised for pattern discovery."
    },
    {
      id: "3",
      timestamp: "8:16 - 15:00",
      title: "Linear Regression Deep Dive",
      explanation: "Mathematical foundation and practical implementation of linear regression for continuous predictions.",
      insight: "Linear regression minimizes the sum of squared errors to find the best-fit line."
    },
    {
      id: "4",
      timestamp: "15:01 - 22:30",
      title: "Decision Trees and Random Forests",
      explanation: "Tree-based algorithms for classification and regression with focus on feature selection and splitting criteria.",
      insight: "Random forests reduce overfitting by aggregating predictions from multiple decision trees."
    },
    {
      id: "5",
      timestamp: "22:31 - 28:00",
      title: "Model Evaluation Techniques",
      explanation: "Understanding training-test splits, cross-validation, and various performance metrics.",
      insight: "Always evaluate models on unseen data to get realistic performance estimates."
    }
  ],
  questions: [
    {
      id: "q1",
      type: "mcq",
      difficulty: "easy",
      mode: "quiz",
      topic: "Machine Learning Basics",
      question: "What is the primary difference between machine learning and traditional programming?",
      options: [
        "ML uses faster computers",
        "ML learns from data instead of explicit rules",
        "ML only works with numbers",
        "ML requires internet connection"
      ],
      correctAnswer: "ML learns from data instead of explicit rules",
      explanation: "Traditional programming requires explicit rules to be coded, while machine learning algorithms learn patterns from data to make predictions or decisions.",
      timestamp: "0:45"
    },
    {
      id: "q2",
      type: "mcq",
      difficulty: "medium",
      mode: "exam",
      topic: "Learning Paradigms",
      question: "Which type of learning would you use to group customers into segments based on purchasing behavior without predefined categories?",
      options: [
        "Supervised classification",
        "Supervised regression",
        "Unsupervised clustering",
        "Reinforcement learning"
      ],
      correctAnswer: "Unsupervised clustering",
      explanation: "Clustering is an unsupervised learning technique that groups similar data points together without needing labeled examples.",
      timestamp: "5:20"
    },
    {
      id: "q3",
      type: "short-answer",
      difficulty: "medium",
      mode: "exam",
      topic: "Linear Regression",
      question: "Explain what the cost function measures in linear regression and why minimizing it is important.",
      correctAnswer: "The cost function (typically Mean Squared Error) measures the average squared difference between predicted and actual values. Minimizing it ensures the model makes accurate predictions by finding the optimal line that best fits the data.",
      explanation: "The cost function quantifies prediction errors. Lower cost means better model performance. Gradient descent is commonly used to minimize this function.",
      timestamp: "12:30"
    },
    {
      id: "q4",
      type: "mcq",
      difficulty: "hard",
      mode: "exam",
      topic: "Decision Trees",
      question: "In a decision tree, which criterion is used to determine the best feature for splitting at each node?",
      options: [
        "Random selection",
        "Alphabetical order of features",
        "Information gain or Gini impurity",
        "Feature with most unique values"
      ],
      correctAnswer: "Information gain or Gini impurity",
      explanation: "Decision trees use metrics like information gain (based on entropy) or Gini impurity to select the feature that best separates the classes at each split.",
      timestamp: "17:45"
    },
    {
      id: "q5",
      type: "open-ended",
      difficulty: "hard",
      mode: "exam",
      topic: "Model Evaluation",
      question: "Why might accuracy be a misleading metric for evaluating a model trained on imbalanced data? Suggest alternative metrics.",
      correctAnswer: "Accuracy can be misleading because a model could achieve high accuracy by simply predicting the majority class. For imbalanced data, precision, recall, F1-score, and AUC-ROC are better alternatives as they account for class distribution.",
      explanation: "In imbalanced datasets, the majority class dominates accuracy calculations. Alternative metrics focus on performance across all classes.",
      timestamp: "24:15"
    },
    {
      id: "q6",
      type: "interview",
      difficulty: "hard",
      mode: "revision",
      topic: "Practical ML",
      question: "Walk me through how you would approach building a spam detection system using machine learning.",
      correctAnswer: "1) Collect and label email data (spam/not spam), 2) Preprocess text (tokenization, removing stop words), 3) Extract features (bag of words, TF-IDF), 4) Split data for training/testing, 5) Train classifier (Naive Bayes, SVM), 6) Evaluate using precision/recall, 7) Deploy and monitor performance.",
      explanation: "This question tests practical understanding of the ML pipeline from data collection to deployment.",
      timestamp: "26:00"
    },
    {
      id: "q7",
      type: "mcq",
      difficulty: "easy",
      mode: "quiz",
      topic: "Learning Paradigms",
      question: "Which of the following is an example of supervised learning?",
      options: [
        "Customer segmentation",
        "Email spam detection",
        "Market basket analysis",
        "Anomaly detection in network traffic"
      ],
      correctAnswer: "Email spam detection",
      explanation: "Spam detection uses labeled examples of spam and non-spam emails to train a classifier, making it supervised learning.",
      timestamp: "4:10"
    },
    {
      id: "q8",
      type: "short-answer",
      difficulty: "easy",
      mode: "revision",
      topic: "Model Evaluation",
      question: "What is the purpose of splitting data into training and test sets?",
      correctAnswer: "To evaluate model performance on unseen data and detect overfitting. The training set is used to learn patterns, while the test set provides an unbiased estimate of how well the model generalizes.",
      explanation: "This fundamental practice prevents optimistic bias in performance estimates.",
      timestamp: "23:00"
    }
  ],
  knowledgeGaps: [
    {
      id: "g1",
      term: "Gradient Descent",
      issue: "Mentioned briefly without explaining the underlying optimization process",
      definition: "An iterative optimization algorithm used to minimize a function by moving in the direction of steepest descent.",
      explanation: "Imagine trying to find the lowest point in a valley while blindfolded. Gradient descent is like taking small steps in the direction that goes downhill, eventually reaching the bottom.",
      example: "When training a linear regression model, gradient descent adjusts the slope and intercept values step by step until the prediction errors are minimized.",
      diagramDescription: "A 3D surface plot showing a bowl-shaped curve with arrows indicating the path from a starting point spiraling down to the minimum."
    },
    {
      id: "g2",
      term: "Overfitting",
      issue: "The concept was mentioned but symptoms and prevention strategies weren't detailed",
      definition: "When a model learns the training data too well, including noise and outliers, causing poor performance on new data.",
      explanation: "It's like memorizing answers for a specific test instead of understanding the subject. You'll ace that exact test but fail similar questions phrased differently.",
      example: "A decision tree that grows too deep might perfectly classify all training examples but fail to generalize because it learned noise rather than true patterns.",
      diagramDescription: "Two plots side by side: one showing a complex curve fitting every training point (overfit), another showing a smoother curve capturing the general trend (good fit)."
    },
    {
      id: "g3",
      term: "Feature Engineering",
      issue: "Briefly touched upon without explaining the process or importance",
      definition: "The process of using domain knowledge to create, select, or transform input variables to improve model performance.",
      explanation: "Think of it as giving the model better ingredients to work with. Instead of raw data, you provide processed insights that make patterns easier to detect.",
      example: "For predicting house prices, instead of using just the house area and number of rooms separately, you might create a 'rooms per square foot' feature that captures space efficiency."
    }
  ]
};
