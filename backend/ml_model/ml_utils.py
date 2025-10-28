import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import OneHotEncoder
import pickle
import os

csv_path = os.path.join(os.path.dirname(__file__), 'data/indian_diet_calories_dataset.csv')
df = pd.read_csv(csv_path)

categorical_features = ['gender','activity_level','goal','diet_preference']
encoder = OneHotEncoder(sparse_output=False)
X_encoded = encoder.fit_transform(df[categorical_features])

import numpy as np
X_num = df[['age','weight','height']].values
X = np.concatenate([X_num, X_encoded], axis=1)
y = df['daily_calorie'].values

model = LinearRegression()
model.fit(X, y)

with open('ml_model.pkl', 'wb') as f:
    pickle.dump(model, f)
with open('encoder.pkl', 'wb') as f:
    pickle.dump(encoder, f)

def predict_calories(user_data):
    """user_data: dict with keys age, weight, height, gender, activity_level, goal, diet_preference"""
    X_num = np.array([[user_data['age'], user_data['weight'], user_data['height']]])
    X_cat = encoder.transform([[user_data['gender'], user_data['activity_level'], user_data['goal'], user_data['diet_preference']]])
    X_input = np.concatenate([X_num, X_cat], axis=1)
    pred = model.predict(X_input)
    return int(pred[0])
