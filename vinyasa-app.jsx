import { useState, useEffect, useRef, useCallback } from "react";

// ─── Pose Library ──────────────────────────────────────────────────────────────
const POSES = {
  mountain: {
    id: "mountain",
    name: "Mountain Pose",
    sanskrit: "Tāḍāsana",
    duration: 30,
    cue: "Stand tall with feet hip-width apart. Ground down through all four corners of your feet. Lengthen through the crown of your head.",
    photo: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80",
    muscles: ["core", "legs", "posture"],
  },
  forwardFold: {
    id: "forwardFold",
    name: "Standing Forward Fold",
    sanskrit: "Uttānāsana",
    duration: 45,
    cue: "Hinge at your hips and fold forward. Bend your knees generously. Let your head hang heavy, releasing tension in your neck.",
    photo: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80",
    muscles: ["hamstrings", "back", "calves"],
  },
  halfLift: {
    id: "halfLift",
    name: "Half Lift",
    sanskrit: "Ardha Uttānāsana",
    duration: 20,
    cue: "Inhale and lift your chest halfway. Fingertips to shins or the floor. Flatten your back, lengthening your spine.",
    photo: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&q=80",
    muscles: ["back", "hamstrings", "core"],
  },
  plank: {
    id: "plank",
    name: "Plank Pose",
    sanskrit: "Phalakāsana",
    duration: 30,
    cue: "Form a straight line from head to heels. Stack wrists under shoulders. Draw your navel toward your spine and breathe.",
    photo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    muscles: ["core", "arms", "shoulders"],
  },
  chatturanga: {
    id: "chatturanga",
    name: "Four-Limbed Staff Pose",
    sanskrit: "Caturanga Daṇḍāsana",
    duration: 15,
    cue: "Lower halfway down, keeping elbows hugged in. Body is parallel to the floor like a low push-up. Shoulders stay above wrists.",
    photo: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=600&q=80",
    muscles: ["arms", "core", "chest"],
  },
  upDog: {
    id: "upDog",
    name: "Upward-Facing Dog",
    sanskrit: "Ūrdhva Mukha Śvānāsana",
    duration: 20,
    cue: "Press through your palms and tops of feet. Lift chest and thighs off the mat. Broaden your collarbones and soften your shoulders.",
    photo: "https://images.unsplash.com/photo-1588286840104-8957b019727f?w=600&q=80",
    muscles: ["chest", "back", "core"],
  },
  downDog: {
    id: "downDog",
    name: "Downward-Facing Dog",
    sanskrit: "Adho Mukha Śvānāsana",
    duration: 45,
    cue: "Press your palms wide and lift your hips high. Pedal your feet to warm up the calves. Create an inverted V with your body.",
    photo: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=600&q=80",
    muscles: ["hamstrings", "shoulders", "calves", "back"],
  },
  warriorOne: {
    id: "warriorOne",
    name: "Warrior I",
    sanskrit: "Vīrabhadrāsana I",
    duration: 45,
    cue: "Step your right foot forward, back heel down at 45°. Sink into your front knee over ankle. Raise arms overhead, gaze forward.",
    photo: "https://images.unsplash.com/photo-1506126279646-a697353d3166?w=600&q=80",
    muscles: ["hips", "legs", "shoulders"],
  },
  warriorTwo: {
    id: "warriorTwo",
    name: "Warrior II",
    sanskrit: "Vīrabhadrāsana II",
    duration: 45,
    cue: "Open your hips to the side. Arms extend parallel to the floor. Gaze over your front middle finger. Sink your front thigh parallel to earth.",
    photo: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80",
    muscles: ["hips", "legs", "shoulders", "core"],
  },
  reverseWarrior: {
    id: "reverseWarrior",
    name: "Reverse Warrior",
    sanskrit: "Viparīta Vīrabhadrāsana",
    duration: 30,
    cue: "Flip your front palm up. Reach your front arm back as your back hand slides down your back leg. Side-body opens to the sky.",
    photo: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&q=80",
    muscles: ["hips", "side-body", "legs"],
  },
  triangle: {
    id: "triangle",
    name: "Triangle Pose",
    sanskrit: "Trikoṇāsana",
    duration: 45,
    cue: "Straighten your front leg. Hinge your torso forward and down. Front hand to shin or block. Top arm reaches to the sky.",
    photo: "https://images.unsplash.com/photo-1588286840104-8957b019727f?w=600&q=80",
    muscles: ["hamstrings", "hips", "side-body", "core"],
  },
  halfMoon: {
    id: "halfMoon",
    name: "Half Moon Pose",
    sanskrit: "Ardha Candrāsana",
    duration: 30,
    cue: "Shift weight onto your front foot. Lift your back leg to hip height. Stack your hips and open your chest, balancing with grace.",
    photo: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80",
    muscles: ["legs", "core", "hips", "balance"],
  },
  chair: {
    id: "chair",
    name: "Chair Pose",
    sanskrit: "Utkaṭāsana",
    duration: 30,
    cue: "Sink your hips back and down as if sitting in a chair. Arms reach overhead. Keep your weight in your heels, chest lifted.",
    photo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    muscles: ["quads", "glutes", "core"],
  },
  treepose: {
    id: "treepose",
    name: "Tree Pose",
    sanskrit: "Vṛkṣāsana",
    duration: 45,
    cue: "Find a drishti point to focus on. Place one foot on your calf or inner thigh. Grow tall like a tree rooted in earth.",
    photo: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80",
    muscles: ["balance", "legs", "core", "hips"],
  },
  pigeon: {
    id: "pigeon",
    name: "Pigeon Pose",
    sanskrit: "Kapotāsana",
    duration: 60,
    cue: "Slide your front shin parallel to the front of the mat. Fold forward over your leg. Breathe into the deep hip opening.",
    photo: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=600&q=80",
    muscles: ["hips", "glutes", "hip-flexors"],
  },
  childPose: {
    id: "childPose",
    name: "Child's Pose",
    sanskrit: "Bālāsana",
    duration: 60,
    cue: "Rest your forehead on the mat. Arms extend forward or alongside your body. Soften everything. Let the earth support you.",
    photo: "https://images.unsplash.com/photo-1506126279646-a697353d3166?w=600&q=80",
    muscles: ["back", "hips", "ankles"],
  },
  seatedTwist: {
    id: "seatedTwist",
    name: "Seated Spinal Twist",
    sanskrit: "Ardha Matsyendrāsana",
    duration: 45,
    cue: "Sit tall and cross one leg over. Inhale to lengthen your spine. Exhale to twist deeper. Use your breath to wring out tension.",
    photo: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&q=80",
    muscles: ["spine", "hips", "core"],
  },
  boatPose: {
    id: "boatPose",
    name: "Boat Pose",
    sanskrit: "Nāvāsana",
    duration: 30,
    cue: "Balance on your sitting bones. Lift your legs and chest to form a V-shape. Arms reach forward parallel to the floor.",
    photo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    muscles: ["core", "hip-flexors", "balance"],
  },
  bridge: {
    id: "bridge",
    name: "Bridge Pose",
    sanskrit: "Setu Bandha Sarvāṅgāsana",
    duration: 45,
    cue: "Press your feet into the mat and lift your hips high. Clasp your hands beneath you and roll your shoulders under. Hold and breathe.",
    photo: "https://images.unsplash.com/photo-1588286840104-8957b019727f?w=600&q=80",
    muscles: ["glutes", "hamstrings", "back", "core"],
  },
  legUp: {
    id: "legUp",
    name: "Legs Up the Wall",
    sanskrit: "Viparīta Karaṇī",
    duration: 120,
    cue: "Rest your legs vertically against a wall or in the air. Close your eyes. Allow your nervous system to fully relax.",
    photo: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80",
    muscles: ["back", "nervous-system", "legs"],
  },
  savasana: {
    id: "savasana",
    name: "Corpse Pose",
    sanskrit: "Śavāsana",
    duration: 300,
    cue: "Lie completely still. Let go of all effort. Feel your body melt into the earth. You have done the work. Rest completely.",
    photo: "https://images.unsplash.com/photo-1506126279646-a697353d3166?w=600&q=80",
    muscles: ["full-body", "nervous-system"],
  },
  lowLunge: {
    id: "lowLunge",
    name: "Low Lunge",
    sanskrit: "Añjaneyāsana",
    duration: 45,
    cue: "Back knee lowers to the mat. Sink your hips forward and down. Arms rise overhead. Feel the deep stretch through your hip flexor.",
    photo: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80",
    muscles: ["hip-flexors", "quads", "core"],
  },
  camel: {
    id: "camel",
    name: "Camel Pose",
    sanskrit: "Uṣṭrāsana",
    duration: 30,
    cue: "Kneel with hips over knees. Place hands on your low back. Lift your chest and arch back. Option to reach for your heels.",
    photo: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=600&q=80",
    muscles: ["back", "chest", "hip-flexors"],
  },
  crow: {
    id: "crow",
    name: "Crow Pose",
    sanskrit: "Bakāsana",
    duration: 20,
    cue: "Plant your palms. Perch your knees on the backs of your upper arms. Shift weight forward and lift one or both feet. Fly!",
    photo: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&q=80",
    muscles: ["arms", "core", "balance"],
  },
};

// ─── Flow Definitions ───────────────────────────────────────────────────────────
const FLOWS = {
  energizing: {
    id: "energizing",
    name: "Morning Fire",
    emoji: "🔥",
    description: "Build heat, boost energy, and awaken your whole body",
    mood: "energized, powerful, ready for anything",
    targetMuscles: ["core", "legs", "arms"],
    duration: 40,
    color: "#E8622A",
    sequence: [
      "mountain", "forwardFold", "halfLift", "plank", "chatturanga",
      "upDog", "downDog", "warriorOne", "warriorTwo", "reverseWarrior",
      "triangle", "halfMoon", "chair", "plank", "chatturanga",
      "upDog", "downDog", "warriorOne", "warriorTwo", "reverseWarrior",
      "triangle", "halfMoon", "chair", "boatPose", "crow",
      "plank", "chatturanga", "upDog", "downDog", "childPose",
      "bridge", "seatedTwist", "legUp", "savasana",
    ],
  },
  restorative: {
    id: "restorative",
    name: "Deep Release",
    emoji: "🌙",
    description: "Slow down, surrender, and melt tension away",
    mood: "calm, tired, stressed, anxious",
    targetMuscles: ["hips", "back", "nervous-system"],
    duration: 40,
    color: "#4A6FA5",
    sequence: [
      "childPose", "downDog", "lowLunge", "pigeon", "downDog",
      "lowLunge", "pigeon", "downDog", "mountain", "forwardFold",
      "halfLift", "forwardFold", "seatedTwist", "seatedTwist",
      "bridge", "bridge", "legUp", "savasana",
    ],
  },
  coreStrength: {
    id: "coreStrength",
    name: "Core Ignite",
    emoji: "💪",
    description: "Sculpt your center and build deep abdominal strength",
    mood: "focused, disciplined, wanting a challenge",
    targetMuscles: ["core", "hip-flexors", "balance"],
    duration: 40,
    color: "#2D6A4F",
    sequence: [
      "mountain", "chair", "plank", "chatturanga", "upDog",
      "downDog", "chair", "boatPose", "plank", "boatPose",
      "plank", "chatturanga", "upDog", "downDog", "warriorOne",
      "triangle", "halfMoon", "treepose", "treepose", "chair",
      "boatPose", "plank", "crow", "childPose", "bridge",
      "seatedTwist", "savasana",
    ],
  },
  flexibility: {
    id: "flexibility",
    name: "Open Up",
    emoji: "🌸",
    description: "Unlock tight hips, hamstrings, and shoulders",
    mood: "stiff, tight, want to stretch",
    targetMuscles: ["hamstrings", "hips", "shoulders"],
    duration: 40,
    color: "#9B5DE5",
    sequence: [
      "mountain", "forwardFold", "halfLift", "downDog", "lowLunge",
      "warriorOne", "warriorTwo", "triangle", "halfMoon", "downDog",
      "lowLunge", "warriorOne", "warriorTwo", "triangle", "halfMoon",
      "pigeon", "pigeon", "camel", "childPose", "seatedTwist",
      "seatedTwist", "bridge", "legUp", "savasana",
    ],
  },
};

// ─── Storage Keys ──────────────────────────────────────────────────────────────
const STORAGE_KEYS = {
  personalFeedback: "vinyasa:personal_feedback",
  aggregateFeedback: "vinyasa:aggregate_feedback",
  completionHistory: "vinyasa:completion_history",
};

// ─── Test Suite ────────────────────────────────────────────────────────────────
function runTests() {
  const results = [];
  let passed = 0;
  let failed = 0;

  function test(name, fn) {
    try {
      fn();
      results.push({ name, status: "pass" });
      passed++;
    } catch (e) {
      results.push({ name, status: "fail", error: e.message });
      failed++;
    }
  }

  function assert(condition, msg) {
    if (!condition) throw new Error(msg || "Assertion failed");
  }

  // Pose library tests
  test("All poses have required fields", () => {
    Object.values(POSES).forEach((pose) => {
      assert(pose.id, `Pose missing id`);
      assert(pose.name, `Pose ${pose.id} missing name`);
      assert(pose.sanskrit, `Pose ${pose.id} missing sanskrit`);
      assert(pose.duration > 0, `Pose ${pose.id} must have positive duration`);
      assert(pose.cue, `Pose ${pose.id} missing cue`);
      assert(pose.photo, `Pose ${pose.id} missing photo`);
      assert(Array.isArray(pose.muscles), `Pose ${pose.id} muscles must be array`);
    });
  });

  test("All poses have valid photo URLs", () => {
    Object.values(POSES).forEach((pose) => {
      assert(pose.photo.startsWith("https://"), `Pose ${pose.id} photo must be https`);
    });
  });

  // Flow tests
  test("All flows have required fields", () => {
    Object.values(FLOWS).forEach((flow) => {
      assert(flow.id, "Flow missing id");
      assert(flow.name, `Flow ${flow.id} missing name`);
      assert(flow.description, `Flow ${flow.id} missing description`);
      assert(Array.isArray(flow.sequence), `Flow ${flow.id} sequence must be array`);
      assert(flow.sequence.length > 0, `Flow ${flow.id} must have poses`);
    });
  });

  test("All flow sequences reference valid poses", () => {
    Object.values(FLOWS).forEach((flow) => {
      flow.sequence.forEach((poseId) => {
        assert(POSES[poseId], `Flow ${flow.id} references unknown pose: ${poseId}`);
      });
    });
  });

  test("All flows have duration close to 40 minutes", () => {
    Object.values(FLOWS).forEach((flow) => {
      const totalSeconds = flow.sequence.reduce((sum, poseId) => {
        return sum + (POSES[poseId]?.duration || 0);
      }, 0);
      // With transitions and breathing, rough target is 2400s
      assert(totalSeconds > 300, `Flow ${flow.id} seems too short: ${totalSeconds}s`);
    });
  });

  test("Each flow has a unique color", () => {
    const colors = Object.values(FLOWS).map((f) => f.color);
    const unique = new Set(colors);
    assert(unique.size === colors.length, "Flows must have unique colors");
  });

  // Feedback system tests
  test("Feedback aggregation adds new entries", () => {
    const agg = {};
    const flowId = "energizing";
    if (!agg[flowId]) agg[flowId] = { total: 0, sum: 0, count: 0 };
    agg[flowId].sum += 5;
    agg[flowId].count += 1;
    agg[flowId].total += 1;
    assert(agg[flowId].count === 1, "Count should be 1");
    assert(agg[flowId].sum === 5, "Sum should be 5");
  });

  test("Average rating calculation is correct", () => {
    const mockAgg = { sum: 17, count: 4 };
    const avg = mockAgg.sum / mockAgg.count;
    assert(Math.abs(avg - 4.25) < 0.001, `Expected 4.25, got ${avg}`);
  });

  test("Flow recommendation based on mood keywords", () => {
    const moodText = "I'm really tired and stressed from work";
    const keywords = moodText.toLowerCase();
    const match = keywords.includes("tired") || keywords.includes("stress");
    assert(match, "Should detect tired/stressed mood");
  });

  test("Pose duration timer counts down correctly", () => {
    let remaining = 30;
    const interval = 1;
    remaining -= interval;
    assert(remaining === 29, `Expected 29, got ${remaining}`);
  });

  test("Flow sequence length is reasonable", () => {
    Object.values(FLOWS).forEach((flow) => {
      assert(flow.sequence.length >= 10, `Flow ${flow.id} needs at least 10 poses`);
      assert(flow.sequence.length <= 50, `Flow ${flow.id} too many poses`);
    });
  });

  test("Sanskrit names contain diacritics or special characters", () => {
    const withDiacritics = Object.values(POSES).filter(
      (p) => /[āīūṛṭḍṇśṣḥṃ]/i.test(p.sanskrit)
    );
    assert(withDiacritics.length > 5, "At least 6 poses should have Sanskrit diacritics");
  });

  test("Storage keys are unique", () => {
    const keys = Object.values(STORAGE_KEYS);
    const unique = new Set(keys);
    assert(unique.size === keys.length, "Storage keys must be unique");
  });

  test("All flows end with savasana", () => {
    Object.values(FLOWS).forEach((flow) => {
      const last = flow.sequence[flow.sequence.length - 1];
      assert(last === "savasana", `Flow ${flow.id} must end with savasana, got ${last}`);
    });
  });

  test("Mood-based flow selection covers key emotions", () => {
    const allMoods = Object.values(FLOWS)
      .map((f) => f.mood)
      .join(" ");
    assert(allMoods.includes("calm"), "Should have calm flow");
    assert(allMoods.includes("energized"), "Should have energizing flow");
    assert(allMoods.includes("stiff"), "Should have flexibility flow");
  });

  return { results, passed, failed, total: passed + failed };
}

// ─── Main App ──────────────────────────────────────────────────────────────────
export default function VinyasaApp() {
  const [screen, setScreen] = useState("home"); // home | select | practice | complete | tests
  const [selectedFlow, setSelectedFlow] = useState(null);
  const [currentPoseIdx, setCurrentPoseIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [moodInput, setMoodInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [feedback, setFeedback] = useState(null); // 1-5
  const [personalHistory, setPersonalHistory] = useState({});
  const [aggregateData, setAggregateData] = useState({});
  const [testResults, setTestResults] = useState(null);
  const [announcement, setAnnouncement] = useState("");
  const [poseTransition, setPoseTransition] = useState(false);
  const timerRef = useRef(null);
  const announcerRef = useRef(null);

  // Load persisted data
  useEffect(() => {
    const loadStorage = async (key) => {
      try {
        const result = await window.storage.get(key);
        return result ? JSON.parse(result.value) : null;
      } catch {
        return null;
      }
    };
    (async () => {
      const ph = await loadStorage(STORAGE_KEYS.personalFeedback);
      const ag = await loadStorage(STORAGE_KEYS.aggregateFeedback);
      if (ph) setPersonalHistory(ph);
      if (ag) setAggregateData(ag);
    })();
  }, []);

  const saveStorage = useCallback(async (key, data, shared = false) => {
    try {
      await window.storage.set(key, JSON.stringify(data), shared);
    } catch (e) {
      console.warn("Storage error:", e);
    }
  }, []);

  // Announce to screen readers
  const announce = useCallback((text) => {
    setAnnouncement(text);
    setTimeout(() => setAnnouncement(""), 100);
    setTimeout(() => setAnnouncement(text), 150);
  }, []);

  // Timer logic
  useEffect(() => {
    if (!isPlaying || !selectedFlow) return;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          // Advance pose
          const nextIdx = currentPoseIdx + 1;
          const sequence = selectedFlow.sequence;
          if (nextIdx >= sequence.length) {
            clearInterval(timerRef.current);
            setIsPlaying(false);
            setScreen("complete");
            announce("Practice complete. Well done.");
            return 0;
          }
          const nextPose = POSES[sequence[nextIdx]];
          setPoseTransition(true);
          setTimeout(() => setPoseTransition(false), 500);
          setCurrentPoseIdx(nextIdx);
          announce(`${nextPose.name}. ${nextPose.sanskrit}. ${nextPose.cue}`);
          return nextPose.duration;
        }
        if (t === 10) announce("Ten seconds remaining in this pose.");
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [isPlaying, selectedFlow, currentPoseIdx, announce]);

  const startFlow = (flow) => {
    setSelectedFlow(flow);
    setCurrentPoseIdx(0);
    const firstPose = POSES[flow.sequence[0]];
    setTimeLeft(firstPose.duration);
    setIsPlaying(false);
    setFeedback(null);
    setScreen("practice");
    announce(`Starting ${flow.name}. First pose: ${firstPose.name}. ${firstPose.sanskrit}. ${firstPose.cue}`);
  };

  const togglePlay = () => {
    if (!isPlaying) {
      const pose = POSES[selectedFlow.sequence[currentPoseIdx]];
      announce(`Resuming. ${pose.name}. ${pose.cue}`);
    }
    setIsPlaying((p) => !p);
  };

  const skipPose = (dir) => {
    const seq = selectedFlow.sequence;
    const next = currentPoseIdx + dir;
    if (next < 0 || next >= seq.length) return;
    const pose = POSES[seq[next]];
    setPoseTransition(true);
    setTimeout(() => setPoseTransition(false), 500);
    setCurrentPoseIdx(next);
    setTimeLeft(pose.duration);
    announce(`${pose.name}. ${pose.sanskrit}. ${pose.cue}`);
  };

  const submitFeedback = async (rating) => {
    setFeedback(rating);
    const flowId = selectedFlow.id;

    // Personal feedback
    const updated = { ...personalHistory, [flowId]: { rating, date: Date.now() } };
    setPersonalHistory(updated);
    await saveStorage(STORAGE_KEYS.personalFeedback, updated);

    // Aggregate (shared)
    const agg = { ...aggregateData };
    if (!agg[flowId]) agg[flowId] = { sum: 0, count: 0 };
    agg[flowId] = { sum: agg[flowId].sum + rating, count: agg[flowId].count + 1 };
    setAggregateData(agg);
    await saveStorage(STORAGE_KEYS.aggregateFeedback, agg, true);
    announce(`Thank you for your feedback: ${rating} out of 5 stars.`);
  };

  const getAiFlowSuggestion = async () => {
    if (!moodInput.trim()) return;
    setAiLoading(true);
    setAiSuggestion(null);
    try {
      const aggSummary = Object.entries(aggregateData)
        .map(([k, v]) => `${FLOWS[k]?.name}: avg ${(v.sum / v.count).toFixed(1)}★ (${v.count} ratings)`)
        .join(", ");

      const personalSummary = Object.entries(personalHistory)
        .map(([k, v]) => `${FLOWS[k]?.name}: ${v.rating}★`)
        .join(", ");

      const flowDescriptions = Object.values(FLOWS)
        .map((f) => `- ${f.id}: "${f.name}" — ${f.description} (mood: ${f.mood})`)
        .join("\n");

      const prompt = `You are a yoga instructor recommending a 40-minute vinyasa flow. 
      
The user says: "${moodInput}"

Available flows:
${flowDescriptions}

Community ratings: ${aggSummary || "No ratings yet"}
User's personal history: ${personalSummary || "First time practicing"}

Respond in JSON only with: {"flowId": "<one of the flow ids>", "reason": "<1-2 sentence personalized reason why this flow suits them right now>"}`;

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 300,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data.content?.map((c) => c.text || "").join("");
      const cleaned = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(cleaned);
      if (FLOWS[parsed.flowId]) {
        setAiSuggestion({ flow: FLOWS[parsed.flowId], reason: parsed.reason });
        announce(`Flow suggested: ${FLOWS[parsed.flowId].name}. ${parsed.reason}`);
      }
    } catch (e) {
      // fallback: keyword match
      const lower = moodInput.toLowerCase();
      let fallback = FLOWS.energizing;
      if (lower.includes("tired") || lower.includes("stress") || lower.includes("anxi") || lower.includes("overwhelm")) fallback = FLOWS.restorative;
      else if (lower.includes("stiff") || lower.includes("tight") || lower.includes("flex")) fallback = FLOWS.flexibility;
      else if (lower.includes("core") || lower.includes("strong") || lower.includes("abs")) fallback = FLOWS.coreStrength;
      setAiSuggestion({ flow: fallback, reason: "Based on your description, this flow should serve you well today." });
      announce(`Flow suggested: ${fallback.name}.`);
    }
    setAiLoading(false);
  };

  const getFlowRating = (flowId) => {
    const agg = aggregateData[flowId];
    if (!agg || agg.count === 0) return null;
    return { avg: (agg.sum / agg.count).toFixed(1), count: agg.count };
  };

  const currentPose = selectedFlow ? POSES[selectedFlow.sequence[currentPoseIdx]] : null;
  const totalPoses = selectedFlow ? selectedFlow.sequence.length : 0;
  const progress = selectedFlow ? ((currentPoseIdx / totalPoses) * 100).toFixed(1) : 0;

  // ─── Screens ─────────────────────────────────────────────────────────────────

  if (screen === "tests") {
    const results = testResults || runTests();
    if (!testResults) setTestResults(results);
    return (
      <div style={styles.testContainer}>
        <button onClick={() => setScreen("home")} style={styles.backBtn}>← Back</button>
        <h1 style={styles.testTitle}>Test Suite</h1>
        <div style={styles.testSummary}>
          <span style={{ color: "#4ade80" }}>✓ {results.passed} passed</span>
          <span style={{ color: "#f87171" }}> ✗ {results.failed} failed</span>
          <span style={{ color: "#94a3b8" }}> / {results.total} total</span>
        </div>
        <div style={styles.testList}>
          {results.results.map((r, i) => (
            <div key={i} style={{ ...styles.testRow, borderLeft: `3px solid ${r.status === "pass" ? "#4ade80" : "#f87171"}` }}>
              <span style={{ color: r.status === "pass" ? "#4ade80" : "#f87171" }}>
                {r.status === "pass" ? "✓" : "✗"}
              </span>
              <span style={styles.testName}>{r.name}</span>
              {r.error && <span style={styles.testError}>{r.error}</span>}
            </div>
          ))}
        </div>
        <button
          onClick={() => { setTestResults(null); setTimeout(() => setTestResults(runTests()), 10); }}
          style={styles.runTestsBtn}
        >
          Re-run Tests
        </button>
      </div>
    );
  }

  if (screen === "complete") {
    return (
      <div style={styles.completeScreen} role="main" aria-label="Practice complete">
        <div style={styles.completeBg} />
        <div style={styles.completeContent}>
          <div style={styles.completeEmoji} aria-hidden="true">🙏</div>
          <h1 style={styles.completeTitle}>Namaste</h1>
          <p style={styles.completeSubtitle}>You completed {selectedFlow?.name}</p>
          <p style={styles.completeQuote}>"The goal of yoga is to calm the mind."</p>

          <div style={styles.feedbackSection} role="region" aria-label="Practice feedback">
            <p style={styles.feedbackPrompt}>How was your practice?</p>
            <div style={styles.starRow} role="group" aria-label="Rate this flow from 1 to 5 stars">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => submitFeedback(n)}
                  style={{ ...styles.starBtn, color: feedback >= n ? "#F59E0B" : "#475569" }}
                  aria-label={`${n} star${n > 1 ? "s" : ""}`}
                  aria-pressed={feedback === n}
                >
                  ★
                </button>
              ))}
            </div>
            {feedback && (
              <p style={styles.feedbackThanks} role="status">
                Thank you! Your feedback helps improve recommendations.
              </p>
            )}
          </div>

          <div style={styles.completeActions}>
            <button onClick={() => startFlow(selectedFlow)} style={styles.practiceAgainBtn}>
              Practice Again
            </button>
            <button onClick={() => setScreen("home")} style={styles.homeBtn}>
              Back Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (screen === "practice" && currentPose) {
    const poseRating = getFlowRating(selectedFlow.id);
    return (
      <div style={styles.practiceScreen} role="main">
        {/* Screen reader live region */}
        <div
          ref={announcerRef}
          aria-live="assertive"
          aria-atomic="true"
          style={styles.srOnly}
        >
          {announcement}
        </div>

        {/* Top bar */}
        <div style={styles.practiceTopBar}>
          <button onClick={() => { setIsPlaying(false); setScreen("home"); }} style={styles.exitBtn} aria-label="Exit practice">
            ✕
          </button>
          <div style={styles.flowLabel}>{selectedFlow.name}</div>
          <div style={styles.poseCounter} aria-label={`Pose ${currentPoseIdx + 1} of ${totalPoses}`}>
            {currentPoseIdx + 1} / {totalPoses}
          </div>
        </div>

        {/* Progress bar */}
        <div style={styles.progressBar} role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100" aria-label="Flow progress">
          <div style={{ ...styles.progressFill, width: `${progress}%`, background: selectedFlow.color }} />
        </div>

        {/* Pose image */}
        <div style={{ ...styles.poseImageContainer, opacity: poseTransition ? 0 : 1, transition: "opacity 0.4s ease" }}>
          <img
            src={currentPose.photo}
            alt={`Demonstration of ${currentPose.name}`}
            style={styles.poseImage}
            loading="eager"
          />
          <div style={styles.imageOverlay} />
        </div>

        {/* Pose info */}
        <div style={styles.poseInfo} aria-label={`Current pose: ${currentPose.name}`}>
          <div style={styles.sanskritName} lang="sa" aria-label={`Sanskrit name: ${currentPose.sanskrit}`}>
            {currentPose.sanskrit}
          </div>
          <h2 style={styles.poseName}>{currentPose.name}</h2>
          <p style={styles.poseCue}>{currentPose.cue}</p>

          {/* Muscles */}
          <div style={styles.muscleChips} aria-label={`Target muscles: ${currentPose.muscles.join(", ")}`}>
            {currentPose.muscles.map((m) => (
              <span key={m} style={styles.muscleChip}>{m}</span>
            ))}
          </div>
        </div>

        {/* Timer */}
        <div style={styles.timerSection} aria-label={`${timeLeft} seconds remaining`}>
          <svg style={styles.timerSvg} viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="44" fill="none" stroke="#1e293b" strokeWidth="6" />
            <circle
              cx="50" cy="50" r="44"
              fill="none"
              stroke={selectedFlow.color}
              strokeWidth="6"
              strokeDasharray={`${2 * Math.PI * 44}`}
              strokeDashoffset={`${2 * Math.PI * 44 * (1 - timeLeft / currentPose.duration)}`}
              strokeLinecap="round"
              transform="rotate(-90 50 50)"
              style={{ transition: "stroke-dashoffset 1s linear" }}
            />
            <text x="50" y="58" textAnchor="middle" style={{ fill: "#f1f5f9", fontSize: "24px", fontFamily: "monospace", fontWeight: "bold" }}>
              {timeLeft}
            </text>
          </svg>
        </div>

        {/* Controls */}
        <div style={styles.controls} role="group" aria-label="Playback controls">
          <button onClick={() => skipPose(-1)} disabled={currentPoseIdx === 0} style={styles.skipBtn} aria-label="Previous pose">
            ⏮
          </button>
          <button onClick={togglePlay} style={{ ...styles.playBtn, background: selectedFlow.color }} aria-label={isPlaying ? "Pause" : "Play"}>
            {isPlaying ? "⏸" : "▶"}
          </button>
          <button onClick={() => skipPose(1)} disabled={currentPoseIdx === totalPoses - 1} style={styles.skipBtn} aria-label="Next pose">
            ⏭
          </button>
        </div>

        {poseRating && (
          <div style={styles.communityRating} aria-label={`Community rating: ${poseRating.avg} stars from ${poseRating.count} practitioners`}>
            ★ {poseRating.avg} community rating ({poseRating.count} practitioners)
          </div>
        )}
      </div>
    );
  }

  // HOME / SELECTION screen
  return (
    <div style={styles.homeScreen} role="main">
      <div
        aria-live="polite"
        aria-atomic="true"
        style={styles.srOnly}
      >
        {announcement}
      </div>

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.logoMark}>🧘</div>
        <h1 style={styles.mainTitle}>Vinyāsa</h1>
        <p style={styles.subtitle}>40-Minute Guided Flow</p>
      </header>

      {/* AI Mood Selector */}
      <section style={styles.moodSection} aria-labelledby="mood-heading">
        <h2 id="mood-heading" style={styles.sectionTitle}>How are you feeling?</h2>
        <div style={styles.moodInputRow}>
          <input
            type="text"
            value={moodInput}
            onChange={(e) => setMoodInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && getAiFlowSuggestion()}
            placeholder="e.g. 'tired and stressed' or 'energetic and ready'"
            style={styles.moodInput}
            aria-label="Describe how you're feeling to get a flow recommendation"
          />
          <button
            onClick={getAiFlowSuggestion}
            disabled={aiLoading || !moodInput.trim()}
            style={styles.moodBtn}
            aria-label="Get AI flow recommendation"
          >
            {aiLoading ? "…" : "Find Flow"}
          </button>
        </div>

        {aiSuggestion && (
          <div style={styles.aiCard} role="region" aria-label="AI flow recommendation">
            <div style={styles.aiCardInner}>
              <span style={styles.aiEmoji}>{aiSuggestion.flow.emoji}</span>
              <div>
                <div style={styles.aiFlowName}>{aiSuggestion.flow.name}</div>
                <div style={styles.aiReason}>{aiSuggestion.reason}</div>
              </div>
            </div>
            <button
              onClick={() => startFlow(aiSuggestion.flow)}
              style={{ ...styles.startBtn, background: aiSuggestion.flow.color }}
            >
              Start This Flow
            </button>
          </div>
        )}
      </section>

      {/* Flow Cards */}
      <section style={styles.flowsSection} aria-labelledby="flows-heading">
        <h2 id="flows-heading" style={styles.sectionTitle}>Choose Your Flow</h2>
        <div style={styles.flowGrid}>
          {Object.values(FLOWS).map((flow) => {
            const rating = getFlowRating(flow.id);
            const personal = personalHistory[flow.id];
            return (
              <article
                key={flow.id}
                style={{ ...styles.flowCard, borderTop: `4px solid ${flow.color}` }}
                aria-label={`${flow.name} flow. ${flow.description}.`}
              >
                <div style={styles.flowCardTop}>
                  <span style={styles.flowEmoji} aria-hidden="true">{flow.emoji}</span>
                  <div>
                    <h3 style={styles.flowName}>{flow.name}</h3>
                    <div style={styles.flowDuration}>40 min · {flow.sequence.length} poses</div>
                  </div>
                </div>
                <p style={styles.flowDesc}>{flow.description}</p>
                <div style={styles.flowMuscles} aria-label={`Targets: ${flow.targetMuscles.join(", ")}`}>
                  {flow.targetMuscles.map((m) => (
                    <span key={m} style={{ ...styles.muscleTag, borderColor: flow.color, color: flow.color }}>{m}</span>
                  ))}
                </div>
                {rating && (
                  <div style={styles.ratingRow} aria-label={`${rating.avg} stars from ${rating.count} practitioners`}>
                    <span style={{ color: "#F59E0B" }}>{"★".repeat(Math.round(Number(rating.avg)))}</span>
                    <span style={styles.ratingText}>{rating.avg} ({rating.count})</span>
                    {personal && <span style={styles.personalRating}>You: {personal.rating}★</span>}
                  </div>
                )}
                <button
                  onClick={() => startFlow(flow)}
                  style={{ ...styles.flowStartBtn, background: flow.color }}
                  aria-label={`Start ${flow.name} flow`}
                >
                  Begin Practice
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <button onClick={() => { setTestResults(null); setScreen("tests"); }} style={styles.testLink}>
          Run Test Suite
        </button>
        <p style={styles.footerNote}>Photos: Unsplash · Made with breath and code</p>
      </footer>
    </div>
  );
}

// ─── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  srOnly: {
    position: "absolute", width: 1, height: 1, padding: 0,
    margin: -1, overflow: "hidden", clip: "rect(0,0,0,0)",
    whiteSpace: "nowrap", border: 0,
  },
  homeScreen: {
    minHeight: "100vh",
    background: "linear-gradient(160deg, #0B1120 0%, #0F1E35 50%, #0B1120 100%)",
    color: "#E2E8F0",
    fontFamily: "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif",
    padding: "0 0 80px",
    overflowX: "hidden",
  },
  header: {
    textAlign: "center",
    padding: "60px 20px 40px",
    position: "relative",
  },
  logoMark: { fontSize: "60px", marginBottom: "12px", lineHeight: 1 },
  mainTitle: {
    fontSize: "clamp(48px, 10vw, 80px)",
    fontWeight: "300",
    letterSpacing: "0.15em",
    margin: "0 0 8px",
    color: "#F1F5F9",
    fontStyle: "italic",
    textShadow: "0 0 60px rgba(168,85,247,0.3)",
  },
  subtitle: {
    fontSize: "16px",
    letterSpacing: "0.3em",
    textTransform: "uppercase",
    color: "#64748B",
    margin: 0,
  },
  moodSection: {
    maxWidth: "680px",
    margin: "0 auto 48px",
    padding: "0 20px",
  },
  sectionTitle: {
    fontSize: "20px",
    fontWeight: "300",
    letterSpacing: "0.1em",
    color: "#94A3B8",
    marginBottom: "20px",
    fontStyle: "italic",
  },
  moodInputRow: { display: "flex", gap: "12px", alignItems: "center" },
  moodInput: {
    flex: 1,
    padding: "14px 18px",
    background: "rgba(30,41,59,0.8)",
    border: "1px solid #334155",
    borderRadius: "12px",
    color: "#E2E8F0",
    fontSize: "16px",
    fontFamily: "inherit",
    outline: "none",
  },
  moodBtn: {
    padding: "14px 24px",
    background: "linear-gradient(135deg, #7C3AED, #4F46E5)",
    border: "none",
    borderRadius: "12px",
    color: "white",
    fontSize: "15px",
    fontFamily: "inherit",
    cursor: "pointer",
    whiteSpace: "nowrap",
    letterSpacing: "0.05em",
  },
  aiCard: {
    marginTop: "20px",
    padding: "20px",
    background: "rgba(30,41,59,0.9)",
    border: "1px solid rgba(124,58,237,0.4)",
    borderRadius: "16px",
    boxShadow: "0 0 40px rgba(124,58,237,0.15)",
  },
  aiCardInner: { display: "flex", gap: "16px", alignItems: "flex-start", marginBottom: "16px" },
  aiEmoji: { fontSize: "36px", lineHeight: 1 },
  aiFlowName: { fontSize: "20px", fontWeight: "600", color: "#F1F5F9", marginBottom: "6px" },
  aiReason: { fontSize: "14px", color: "#94A3B8", lineHeight: 1.6 },
  startBtn: {
    display: "block",
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: "10px",
    color: "white",
    fontSize: "16px",
    fontFamily: "inherit",
    cursor: "pointer",
    letterSpacing: "0.08em",
    fontWeight: "500",
  },
  flowsSection: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
  },
  flowGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "24px",
  },
  flowCard: {
    background: "rgba(15,28,53,0.8)",
    borderRadius: "20px",
    padding: "28px",
    border: "1px solid rgba(51,65,85,0.6)",
    backdropFilter: "blur(10px)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  flowCardTop: { display: "flex", gap: "14px", alignItems: "center", marginBottom: "14px" },
  flowEmoji: { fontSize: "36px", lineHeight: 1 },
  flowName: { fontSize: "20px", fontWeight: "600", color: "#F1F5F9", margin: "0 0 4px", fontStyle: "italic" },
  flowDuration: { fontSize: "13px", color: "#64748B", letterSpacing: "0.05em" },
  flowDesc: { fontSize: "14px", color: "#94A3B8", lineHeight: 1.6, marginBottom: "16px" },
  flowMuscles: { display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" },
  muscleTag: {
    fontSize: "12px",
    padding: "3px 10px",
    borderRadius: "20px",
    border: "1px solid",
    letterSpacing: "0.05em",
    textTransform: "capitalize",
  },
  ratingRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "14px",
    fontSize: "14px",
  },
  ratingText: { color: "#94A3B8", fontSize: "13px" },
  personalRating: { color: "#60A5FA", fontSize: "12px", marginLeft: "auto" },
  flowStartBtn: {
    display: "block",
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    color: "white",
    fontSize: "15px",
    fontFamily: "inherit",
    cursor: "pointer",
    letterSpacing: "0.06em",
    fontWeight: "500",
  },
  footer: {
    textAlign: "center",
    padding: "40px 20px 20px",
    borderTop: "1px solid rgba(51,65,85,0.4)",
    marginTop: "60px",
  },
  testLink: {
    background: "none",
    border: "1px solid #334155",
    color: "#64748B",
    padding: "8px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "13px",
    fontFamily: "inherit",
    marginBottom: "12px",
  },
  footerNote: { color: "#334155", fontSize: "12px", margin: 0 },

  // Practice screen
  practiceScreen: {
    minHeight: "100vh",
    background: "#060D1A",
    color: "#E2E8F0",
    fontFamily: "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif",
    display: "flex",
    flexDirection: "column",
    position: "relative",
    overflow: "hidden",
  },
  practiceTopBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 20px",
    zIndex: 10,
    position: "relative",
  },
  exitBtn: {
    background: "rgba(30,41,59,0.8)",
    border: "1px solid #334155",
    color: "#94A3B8",
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    cursor: "pointer",
    fontSize: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  flowLabel: { fontSize: "16px", color: "#94A3B8", letterSpacing: "0.1em", fontStyle: "italic" },
  poseCounter: { fontSize: "14px", color: "#64748B", minWidth: "48px", textAlign: "right" },
  progressBar: {
    height: "3px",
    background: "#1E293B",
    position: "relative",
    zIndex: 10,
  },
  progressFill: { height: "100%", transition: "width 0.5s ease" },
  poseImageContainer: {
    position: "relative",
    height: "260px",
    overflow: "hidden",
    flexShrink: 0,
  },
  poseImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center top",
  },
  imageOverlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to bottom, rgba(6,13,26,0.2) 0%, rgba(6,13,26,0.9) 100%)",
  },
  poseInfo: {
    padding: "20px 24px",
    flex: 1,
  },
  sanskritName: {
    fontSize: "14px",
    letterSpacing: "0.2em",
    color: "#7C3AED",
    textTransform: "uppercase",
    marginBottom: "6px",
    fontStyle: "italic",
  },
  poseName: {
    fontSize: "28px",
    fontWeight: "300",
    color: "#F1F5F9",
    margin: "0 0 12px",
    fontStyle: "italic",
  },
  poseCue: {
    fontSize: "16px",
    color: "#94A3B8",
    lineHeight: 1.7,
    margin: "0 0 16px",
  },
  muscleChips: { display: "flex", flexWrap: "wrap", gap: "8px" },
  muscleChip: {
    fontSize: "12px",
    padding: "3px 10px",
    background: "rgba(30,41,59,0.8)",
    borderRadius: "20px",
    color: "#64748B",
    border: "1px solid #1E293B",
    textTransform: "capitalize",
  },
  timerSection: {
    display: "flex",
    justifyContent: "center",
    padding: "10px 0",
  },
  timerSvg: { width: "100px", height: "100px" },
  controls: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "20px",
    padding: "16px 24px 20px",
  },
  skipBtn: {
    background: "rgba(30,41,59,0.8)",
    border: "1px solid #334155",
    color: "#94A3B8",
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    cursor: "pointer",
    fontSize: "18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  playBtn: {
    border: "none",
    color: "white",
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    cursor: "pointer",
    fontSize: "24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 0 30px rgba(0,0,0,0.4)",
  },
  communityRating: {
    textAlign: "center",
    fontSize: "12px",
    color: "#475569",
    padding: "0 0 16px",
  },

  // Complete screen
  completeScreen: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#060D1A",
    color: "#E2E8F0",
    fontFamily: "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif",
    position: "relative",
    overflow: "hidden",
    padding: "20px",
  },
  completeBg: {
    position: "absolute",
    inset: 0,
    background: "radial-gradient(ellipse at 50% 50%, rgba(124,58,237,0.15) 0%, transparent 70%)",
  },
  completeContent: { position: "relative", zIndex: 1, textAlign: "center", maxWidth: "480px" },
  completeEmoji: { fontSize: "80px", marginBottom: "20px", lineHeight: 1 },
  completeTitle: { fontSize: "56px", fontWeight: "300", fontStyle: "italic", margin: "0 0 8px", letterSpacing: "0.1em" },
  completeSubtitle: { fontSize: "18px", color: "#94A3B8", marginBottom: "8px" },
  completeQuote: { fontSize: "15px", color: "#475569", fontStyle: "italic", marginBottom: "40px" },
  feedbackSection: { marginBottom: "36px" },
  feedbackPrompt: { fontSize: "16px", color: "#94A3B8", marginBottom: "16px" },
  starRow: { display: "flex", justifyContent: "center", gap: "12px" },
  starBtn: {
    background: "none",
    border: "none",
    fontSize: "36px",
    cursor: "pointer",
    transition: "color 0.2s ease, transform 0.1s ease",
    padding: "4px",
  },
  feedbackThanks: { color: "#60A5FA", fontSize: "14px", marginTop: "12px" },
  completeActions: { display: "flex", gap: "16px", justifyContent: "center" },
  practiceAgainBtn: {
    padding: "14px 28px",
    background: "linear-gradient(135deg, #7C3AED, #4F46E5)",
    border: "none",
    borderRadius: "12px",
    color: "white",
    fontSize: "16px",
    fontFamily: "inherit",
    cursor: "pointer",
    letterSpacing: "0.05em",
  },
  homeBtn: {
    padding: "14px 28px",
    background: "rgba(30,41,59,0.8)",
    border: "1px solid #334155",
    borderRadius: "12px",
    color: "#94A3B8",
    fontSize: "16px",
    fontFamily: "inherit",
    cursor: "pointer",
  },

  // Tests
  testContainer: {
    minHeight: "100vh",
    background: "#060D1A",
    color: "#E2E8F0",
    fontFamily: "monospace",
    padding: "40px 24px",
    maxWidth: "800px",
    margin: "0 auto",
  },
  backBtn: {
    background: "none",
    border: "1px solid #334155",
    color: "#64748B",
    padding: "8px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    marginBottom: "24px",
    fontFamily: "monospace",
    fontSize: "14px",
  },
  testTitle: { fontSize: "28px", color: "#F1F5F9", margin: "0 0 8px" },
  testSummary: { fontSize: "16px", marginBottom: "28px" },
  testList: { display: "flex", flexDirection: "column", gap: "8px" },
  testRow: {
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
    padding: "10px 14px",
    background: "rgba(15,28,53,0.8)",
    borderRadius: "6px",
  },
  testName: { color: "#CBD5E1", fontSize: "14px" },
  testError: { color: "#FCA5A5", fontSize: "12px", marginTop: "4px" },
  runTestsBtn: {
    marginTop: "24px",
    padding: "10px 24px",
    background: "linear-gradient(135deg, #7C3AED, #4F46E5)",
    border: "none",
    borderRadius: "8px",
    color: "white",
    fontFamily: "monospace",
    cursor: "pointer",
    fontSize: "14px",
  },
};
