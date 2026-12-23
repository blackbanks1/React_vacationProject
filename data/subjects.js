export const subjects = [
    {
        slug:"mathematics",
        name:"Mathematics",
        level:"senior 6 / TVET L5",
        description:"Master algebra , calculus , probability and applied math for national exams.",
        topics :  [
            {
                "title":"domain of definition and limits",
                "summary":"finding limits to definition of infinity ,applying hospital rule and finding Domf by denomenter differ from zero",
            },
            {
                "title":"Apply Fundamentals of Integrals",
                "summary":"Integrals are inverse of derivatives , finding definite & indefinite integrals and scketching graph and finding area of closed surface",
            },
            {
                "title":"Probability & statistics",
                "summary":"Mean,Variance,Standard deviation and conditional probability.",
            },
        ],
    },
    {
        slug:"machinelearning",
        name:"Machine Learning",
        level:"TVET L5",
        description:"Master Machine concepts , train models and build AI tools",
        topics: [
            {
            "title":"Apply Data Pre-Processing",
            "summary":"Description of Machine learning , data collection , data visualization and perform data cleaning",
            },
            {
                "title":"Develop Machine Learning Model",
                "summary":"Decribe Machine Learning algorithms & Applications and selecting Machine Learning Algorithm",
            },
            {
                "title":"Perform Model Deployment",
                "summary":"Choosing Deployment Method and Integration of Model file",
            },

        ],
    },
    {
        slug:"reactjs",
        name:"React JS Application",
        level:"TVET L5",
        description:"Learn React fundamentals and Develop a React js Application",
        topics:[
            {
                "title":"Develop React.Js Application",
                "summary":"Preparation of React.js Environment ,Applying React Basics and Application of UI Navigation"
            },
            {
                "title":"Applying Tailwind CSS",
                "summary":"Applying tailwind css utilities and Responsive design principles",
            },
        ],

    },
 ];
 export const questions = [
    {
        id:1,
        subjectslug:"mathematics",
        difficulty:"Easy",
        question:"what is derivative of f(x) = 3x² + 5x?",
        options:["6x + 5","6x"," 9x+5 "],
        CorrectAnswer:"6x + 5 ",
        explaination:"Apply the power rule : d/dx(3x²) = 6x and d/dx(5x) = 5"
    },
    {
        id:2,
        subjectslug:"mathematics",
        difficulty:"Easy",
        question:"what is inverse of f(x) = x²?",
        options:["6x + 5","6x", "x<sup>3</sup>" ],
        CorrectAnswer:"x^3/3 ",
        explaination:"Apply the power rule : d/dx(x²) = x^3/3 "
    },
 ];