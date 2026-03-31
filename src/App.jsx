import { useState } from "react"; // React에서 useState 훅을 불러옵니다.

function VideoCard({ title, channel, views }) {
  // likes, clicks는 두 개의 상태를 선언 
  // setLikes, setClicks는 각 상태를 변경하는 함수, 상태 값을 바꾸려면 반드시 이 함수들을 사용해야함
  // useState(0)는 각각 likes와 clicks의 초기 값을 0으로 설정
  const [likes, setLikes] = useState(0); // 좋아요 수를 상태로 관리 
  const [clicks, setClicks] = useState(0); // 클릭 수를 상태로 관리

  // 카드 클릭 시 클릭 수 증가
  const handleCardClick = () => {
    setClicks(clicks + 1); // setClicks를 이용해 clicks 상태를 증가
  };

  // 좋아요 클릭 시 좋아요 수 증가
  const handleLikeClick = (event) => {
    event.stopPropagation(); // 카드 클릭과 좋아요 클릭이 동시에 실행되지 않도록 막기
    setLikes(likes + 1); 
  };

  return (
    <div
      onClick={handleCardClick} // 카드 클릭 시 handleCardClick 함수 실행
      style={{
        border: "1px solid #ccc", // 카드의 테두리 스타일
        borderRadius: "12px", // 카드의 테두리 스타일
        padding: "16px", // 카드 내부의 여백
        marginBottom: "12px", // 카드 간의 간격
        cursor: "pointer", // 커서를 손 모양으로 변경 (클릭 가능 표시)
      }}
    >
      <h3>{title}</h3> {/* 영상 제목 표시 */}
      <p>채널: {channel}</p> {/* 영상의 채널 이름 표시 */}
      <p>조회수: {views}</p> {/* 조회수 표시 */}
      <p>클릭 수: {clicks}</p> {/* 클릭 수 표시 */}
      <p>좋아요 수: {likes}</p> {/* 좋아요 수 표시 */}
      <button onClick={handleLikeClick}> 좋아요 </button> {/* 좋아요 버튼 클릭 시 handleLikeClick 실행 */}
    </div>
  );
}

function VideoList({ videos }) {
  return (
    <div>
      {videos.map((video) => (
        <VideoCard
          key={video.id} // 각 VideoCard의 고유 키
          title={video.title} // 영상 제목
          channel={video.channel} // 영상 채널
          views={video.views} // 조회수
        />
      ))}
    </div>
  );
}

function App() {
  const [filter, setFilter] = useState("전체"); // 필터 상태를 "전체"로 초기화
  const videos = [
    {
      id: 1,
      title: "리액트 기초 강의", 
      channel: "코딩채널", 
      views: "10만",
      category: "공부",
    },
    {
      id: 2,
      title: "자바스크립트 완벽 정리",
      channel: "개발자TV",
      views: "25만",
      category: "자바스크립트",
    },
    {
      id: 3,
      title: "프론트엔드 취업 로드맵",
      channel: "코딩랩",
      views: "5만",
      category: "취업",
    },
    {
      id: 4,
      title: "React props 쉽게 이해하기",
      channel: "리액트쌤",
      views: "8만",
      category: "공부",
    },
  ];

  // 선택된 필터에 맞게 비디오 리스트를 필터링
  const filteredVideos =
    filter === "전체"
      ? videos // 필터가 전체일 경우 모든 영상 표시
      : videos.filter((video) => video.category === filter); // 선택된 카테고리만 필터링
  return (
    <div style={{ padding: "20px" }}> {/* 전체적인 여백 설정 */}
      <h1> 추천 영상</h1>
      <div style={{ marginBottom: "20px" }}>
        {/* 각 카테고리를 선택할 수 있는 버튼들 */}
        <button onClick={() => setFilter("전체")}>전체</button>
        <button onClick={() => setFilter("공부")} style={{ marginLeft: "8px" }}>
          공부
        </button>
        <button onClick={() => setFilter("자바스크립트")} style={{ marginLeft: "8px" }}>
          자바스크립트
        </button>
        <button onClick={() => setFilter("취업")} style={{ marginLeft: "8px" }}>
          취업
        </button>
      </div>
      <p>현재 필터: {filter}</p> {/* 현재 선택된 필터 표시 */}
      <VideoList videos={filteredVideos} /> {/* 필터링된 비디오 리스트 표시 */}
    </div>
  );
}
export default App; // App 컴포넌트를 내보냄