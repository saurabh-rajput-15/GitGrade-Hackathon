import { GoogleGenAI, Type } from "@google/genai";
import { RepoContext, AnalysisResult } from '../types';

export const analyzeRepoWithGemini = async (context: RepoContext): Promise<AnalysisResult> => {
  if (!process.env.API_KEY) {
    throw new Error("Missing API_KEY in environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Construct a prompt context
  const fileStructure = context.files.map(f => `${f.type === 'dir' ? '📁' : '📄'} ${f.name}`).join('\n');
  const commits = context.recentCommits.map(c => `- [${c.date.split('T')[0]}] ${c.message}`).join('\n');
  const readmeSnippet = context.readmeContent 
    ? context.readmeContent.slice(0, 4000) 
    : "No README found.";

  const prompt = `
    You are GitGrade, a dual-mode AI engine analyzing a GitHub repository. 
    You must generate output for two distinct personas simultaneously:
    1. **Personal Mentor Mode**: Supportive, constructive, detailed, focused on learning and specific code improvements.
    2. **Recruiter/Judge Mode**: Direct, professional, skeptical, focused on hiring risk and ROI.

    Repository: ${context.details.full_name}
    Description: ${context.details.description}
    Language: ${context.details.language}
    Topics: ${context.details.topics.join(', ')}
    
    File Structure:
    ${fileStructure}

    Recent Commits:
    ${commits}

    README Preview:
    ${readmeSnippet}

    TASKS:

    --- FOR PERSONAL MODE (MENTOR) ---
    1. **Developer Profile**: Infer experience level, habits, and strength.
    2. **Skill Analysis**: Separate skills into "Demonstrated", "Partially Demonstrated" (needs work), and "Missing" (expected but absent).
    3. **Score Explanations**: For low-scoring areas, explain EXACTLY why marks were lost (Expected vs Actual).
    4. **Next 3 Commits**: Concrete coding tasks to improve the repo.
    5. **1-Week Plan**: Daily schedule.
    6. **Simulation**: Before vs After scores.
    7. **Confidence Booster**: A motivating closing.

    --- FOR RECRUITER MODE (HIRING MANAGER) ---
    1. **Executive Summary**: 10-second read on quality and risk.
    2. **Decision**: "Strong Yes", "Maybe", or "No". Top 3 reasons.
    3. **Role Fit**: Intern, Entry-level, Hackathon, Open Source.
    4. **Hiring Risks**: Specific risks (e.g., "Regression Risk due to lack of tests").
    5. **Git Hygiene**: Score based on commit messages/frequency.
    6. **Originality**: Is it a tutorial clone or original work?
    7. **Final Verdict**: One sentence summary.

    --- CORE ---
    1. **Score**: 0-100 based on industry standards.
    2. **Breakdown**: Quality, Structure, Docs, Testing, Commits, Relevance.

    Output strict JSON.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.INTEGER },
          maturity: { type: Type.STRING },
          summary: { type: Type.STRING },
          estimatedTime: { type: Type.STRING },
          
          // Core Breakdown
          breakdown: {
            type: Type.OBJECT,
            properties: {
              codeQuality: { type: Type.INTEGER },
              structure: { type: Type.INTEGER },
              documentation: { type: Type.INTEGER },
              testing: { type: Type.INTEGER },
              commits: { type: Type.INTEGER },
              relevance: { type: Type.INTEGER },
            }
          },
          roadmap: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                priority: { type: Type.STRING },
                learningOutcome: { type: Type.STRING }
              }
            }
          },

          // --- RECRUITER MODE ---
          executiveSummary: { type: Type.STRING },
          recruiterDecision: {
            type: Type.OBJECT,
            properties: {
              status: { type: Type.STRING, enum: ["Strong Yes", "Maybe", "No"] },
              topReasons: { type: Type.ARRAY, items: { type: Type.STRING } },
              fixToFlip: { type: Type.STRING }
            }
          },
          readiness: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                stage: { type: Type.STRING, enum: ["Internship", "Entry-Level", "Hackathon", "Open Source"] },
                score: { type: Type.INTEGER },
                reason: { type: Type.STRING }
              }
            }
          },
          hiringRisks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                risk: { type: Type.STRING },
                level: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
                description: { type: Type.STRING }
              }
            }
          },
          gitHygiene: {
             type: Type.OBJECT,
             properties: {
                score: { type: Type.INTEGER },
                summary: { type: Type.STRING }
             }
          },
          projectOriginality: {
             type: Type.OBJECT,
             properties: {
                score: { type: Type.INTEGER },
                explanation: { type: Type.STRING }
             }
          },
          finalVerdict: { type: Type.STRING },

          // --- PERSONAL MODE ---
          developerProfile: {
            type: Type.OBJECT,
            properties: {
              experienceLevel: { type: Type.STRING, enum: ["Beginner", "Intermediate", "Advanced"] },
              habits: { type: Type.STRING },
              keyStrength: { type: Type.STRING }
            }
          },
          skillAnalysis: {
            type: Type.OBJECT,
            properties: {
              demonstrated: { type: Type.ARRAY, items: { type: Type.STRING } },
              partiallyDemonstrated: { type: Type.ARRAY, items: { type: Type.STRING } },
              missing: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          },
          scoreExplanations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING },
                score: { type: Type.INTEGER },
                expected: { type: Type.STRING },
                actual: { type: Type.STRING },
                impact: { type: Type.STRING }
              }
            }
          },
          nextThreeCommits: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                order: { type: Type.INTEGER },
                message: { type: Type.STRING },
                files: { type: Type.ARRAY, items: { type: Type.STRING } },
                impact: { type: Type.STRING }
              }
            }
          },
          oneWeekPlan: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.STRING },
                time: { type: Type.STRING },
                task: { type: Type.STRING }
              }
            }
          },
          simulation: {
            type: Type.OBJECT,
            properties: {
              currentScore: { type: Type.INTEGER },
              potentialScore: { type: Type.INTEGER },
              currentLevel: { type: Type.STRING },
              levelAfterUpgrade: { type: Type.STRING }
            }
          },
          confidenceBooster: { type: Type.STRING },
          readmeTemplate: { type: Type.STRING }
        }
      }
    }
  });

  if (response.text) {
    return JSON.parse(response.text) as AnalysisResult;
  }
  
  throw new Error("Failed to generate analysis from AI.");
};
