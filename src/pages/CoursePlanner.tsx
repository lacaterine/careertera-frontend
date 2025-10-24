//CoursePlanner.tsx

import { useCoursePlanner } from "@/features/courses/hooks/useCoursePlanner";
import JobSelector from "@/features/courses/components/JobSelector";
import CourseForm from "@/features/courses/components/CourseForm";
import StatusMessage from "@/features/courses/components/StatusMessage";
import CourseIntro from "@/features/courses/components/CourseIntro";
import CourseOverview from "@/features/courses/components/CourseOverview";

export default function CoursePlanner() {
  const {
    selectedProfile,
    jobs,
    selectedJob,
    setSelectedJob,
    style,
    setStyle,
    hoursPerWeek,
    setHoursPerWeek,
    loading,
    statusMessage,
    statusType,
    courseIntro,
    overview,
    handleSubmit,
  } = useCoursePlanner();

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Plan Your Career Course</h1>

      {statusMessage && (
        <StatusMessage message={statusMessage} type={statusType} />
      )}

      {!selectedProfile && (
        <p className="text-red-500">Please select a career profile first.</p>
      )}

      {selectedProfile && (
        <>
          <JobSelector
            jobs={jobs}
            selectedJob={selectedJob}
            onSelect={setSelectedJob}
          />
          <CourseForm
            style={style}
            hoursPerWeek={hoursPerWeek}
            loading={loading}
            onStyleChange={setStyle}
            onHoursChange={setHoursPerWeek}
            onSubmit={handleSubmit}
          />
        </>
      )}

      {courseIntro && <CourseIntro intro={courseIntro} />}
      {overview && <CourseOverview overview={overview} />}
    </div>
  );
}
