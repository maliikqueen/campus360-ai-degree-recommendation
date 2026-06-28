\# Integration Guide – Campus 360 AI Degree Recommendation



Frontend

cd frontend

npm install

npm run dev



\## Backend Integration



\### 1. Copy the `recommendation` app



```bash

cp -r recommendation /path/to/your/backend/





2\. Add to INSTALLED\_APPS

python

INSTALLED\_APPS = \[

&#x20;   ...

&#x20;   'recommendation',

]





3\. Add URLs

python

\# In your main urls.py

urlpatterns = \[

&#x20;   ...

&#x20;   path('api/students/', include('recommendation.urls')),

]





4\. Run migrations

bash

python manage.py makemigrations recommendation

python manage.py migrate





5\. Seed data

bash

python manage.py seed\_ai\_data





Frontend Integration

1\. Copy AI components

bash

\# Copy to your React app

cp -r frontend/src/components/steps /your/react/src/components/

cp -r frontend/src/hooks /your/react/src/

cp -r frontend/src/pages /your/react/src/

cp -r frontend/src/services /your/react/src/

cp -r frontend/src/utils /your/react/src/





2\. Add route

jsx

<Route path="/recommendation" element={<RecommendationPage />} />

3\. Add button

jsx

<button onClick={() => setView('recommendation')}>

&#x20; 🎓 AI Recommendation

</button>





Dependencies

Backend

bash

pip install django djangorestframework psycopg2-binary

Frontend

bash

npm install axios react-router-dom

text



\---



\### Step 5: Create `requirements.txt`



```bash

\# Run this in your backend folder

pip freeze > requirements.txt

Step 6: Create package.json

bash

cd frontend

npm init -y

npm install axios react-router-dom













