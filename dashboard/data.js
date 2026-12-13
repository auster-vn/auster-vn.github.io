// The report indexes selected technologies and capabilities for each published project.
const PORTFOLIO = {
  domains: {
    mobility: {en:"Urban mobility",vi:"Giao thông đô thị",color:"#a5583c"},
    reliability: {en:"Data reliability",vi:"Độ tin cậy dữ liệu",color:"#554ba1"},
    careers: {en:"Careers",vi:"Nghề nghiệp",color:"#176c60"},
    weather: {en:"Weather",vi:"Thời tiết",color:"#4387b0"},
    health: {en:"Health",vi:"Sức khỏe",color:"#c68140"},
    media: {en:"Media",vi:"Truyền thông",color:"#9174ab"},
    developer: {en:"Developer tools",vi:"Công cụ lập trình",color:"#758851"}
  },
  skills: {
    pipelines:["Data pipelines","Pipeline dữ liệu"],
    analytics:["Analytical modeling","Mô hình phân tích"],
    serving:["APIs & delivery","API & triển khai"],
    ml:["Applied ML & retrieval","ML & truy xuất"],
    streaming:["Streaming & events","Xử lý sự kiện"],
    spatial:["Geospatial systems","Dữ liệu không gian"]
  },
  projects: [
    {id:"jobradar",name:"JobRadar VN",domain:"careers",repo:"JobRadar",demo:"https://jobsradar.cv/",skills:["pipelines","analytics","ml","serving"],tech:["Python","FastAPI","PostgreSQL","dbt","XGBoost","MLflow","Next.js"],
     summary:["Compare skills and pay across Vietnamese tech job listings.","So sánh kỹ năng và mức lương giữa các tin tuyển dụng công nghệ ở Việt Nam."],
     detail:["The pipeline standardizes job titles, skills and published salaries. The salary model was evaluated on 69 held-out TopCV listings.","Pipeline chuẩn hóa chức danh, kỹ năng và mức lương công bố. Mô hình dự đoán lương được kiểm thử trên 69 tin TopCV dành riêng cho đánh giá."],
     result:{
       label:["Salary prediction error (MAPE)","Sai số dự báo lương (MAPE)"],
       note:["Lower error is better.","Sai số càng thấp càng tốt."],
       unit:"percent",
       comparisons:[
         {label:["Salary model","Mô hình lương"],value:11.88},
         {label:["Training median","Trung vị tập huấn luyện"],value:19.27}
       ]
     },
     source:"blob/main/docs/completion_audit.md",sourceLabel:["Read the evaluation","Xem báo cáo đánh giá"]},
    {id:"zonecast",name:"ZoneCast NYC",domain:"mobility",demo:"https://zonecastnyc.tcpaper.cv/",
     paper:"paper/zonecast.pdf",study:"#evaluation",
     skills:["pipelines","analytics","serving","ml","spatial"],tech:["Python","LightGBM","PyTorch","SQLite"],
     summary:["Explore hourly yellow taxi pickup forecasts across 262 New York City zones.","Khám phá dự báo số lượt đón taxi vàng theo giờ tại 262 vùng ở thành phố New York."],
     detail:["Replay 31 days in October 2026. Compare the seasonal median and its 80% prediction interval with actual pickups for any zone. The paper examines why citywide coverage can hide larger errors at airports.","Chọn một trong 31 ngày của tháng 10/2026 để đối chiếu số lượt đón thực tế với dự báo trung vị và khoảng dự báo 80% ở từng vùng. Bài nghiên cứu phân tích vì sao độ phủ toàn thành phố có thể che khuất sai số lớn tại các sân bay."]},
    {id:"strata-replay",name:"Strata Replay",domain:"reliability",demo:"https://strata.tcpaper.cv/",
     paper:"strata-replay.pdf",study:"divvy.html",
     skills:["pipelines","analytics","ml"],tech:["Python","SQLite","NumPy","scikit-learn"],
     summary:["Trace a fault through a SQL warehouse and inspect the evidence for each repair.","Lần theo lỗi qua các bảng SQL và xem bằng chứng xác minh từng lần sửa."],
     detail:["The study covers 848 New York flight cases and 644 Chicago bike-share cases. An exploratory test added daily source totals to the duplicate-key rule.","Nghiên cứu gồm 848 ca trên dữ liệu chuyến bay New York và 644 ca trên dữ liệu xe đạp Chicago. Thử nghiệm thăm dò bổ sung đối soát dữ liệu nguồn theo ngày vào quy tắc phát hiện trùng khóa."],
     result:{
       label:["Chicago repairs for single-root faults","Ca sửa thành công ở Chicago với một nguyên nhân lỗi"],
       note:["Both policies use the same eligible cases.","Hai cách dùng cùng tập ca đủ điều kiện."],
       denominator:456,
       comparisons:[
         {label:["Key rule","Trùng khóa"],value:148},
         {label:["With source totals","Thêm đối soát"],value:310}
       ]
     }},
    {id:"geoweather",name:"GeoWeather",domain:"weather",repo:"geoWeather",demo:"https://geoweather.cv/",skills:["pipelines","analytics","serving","streaming","spatial"],tech:["Python","FastAPI","PostGIS","TimescaleDB","H3","Kafka","MapLibre GL"],
     summary:["Explore local weather on a map and ask questions in Vietnamese.","Khám phá thời tiết trên bản đồ và đặt câu hỏi bằng tiếng Việt."],
     detail:["Weather lookups calculate H3 cells at resolutions 4 and 7. The streaming job groups observations into hourly windows by resolution-4 cell, and the map receives updates over WebSockets.","API tính ô H3 ở độ phân giải 4 và 7. Tác vụ streaming gom quan trắc theo giờ vào ô cấp 4, còn bản đồ nhận cập nhật qua WebSocket."],
     source:"blob/main/services/streaming/jobs/aggregate_job.py",sourceLabel:["View the aggregation code","Xem mã tổng hợp dữ liệu"]},
    {id:"nutrilens",name:"NutriLens AI",domain:"health",repo:"NutriLens-AI",demo:"https://nutrilens.cv/",skills:["pipelines","ml","serving"],tech:["Python","FastAPI","PostgreSQL","pgvector","Next.js"],
     summary:["Compare food labels and ask nutrition questions with cited answers.","So sánh nhãn thực phẩm và hỏi về dinh dưỡng với câu trả lời có dẫn nguồn."],
     detail:["Combines barcode lookup and nutrition scoring with hybrid document retrieval. A knowledge release must pass its evaluation checks before publication.","Kết hợp tra cứu mã vạch, chấm điểm dinh dưỡng và truy xuất tài liệu. Mỗi phiên bản kho kiến thức phải vượt qua bước đánh giá trước khi phát hành."],
     source:"blob/main/docs/DATA_PLATFORM.md",sourceLabel:["Explore the data platform","Xem nền tảng dữ liệu"]},
    {id:"vietnews",name:"VietNews",domain:"media",repo:"vietnews",demo:"https://vietnews.cv/",skills:["pipelines","analytics","serving"],tech:["Python","FastAPI","PostgreSQL","Redis","Next.js","TypeScript"],
     summary:["Deduplicate Vietnamese news, rank stories and generate shareable graphics.","Khử trùng lặp tin tiếng Việt, xếp hạng bài và dựng đồ họa chia sẻ."],
     detail:["An ingestion pipeline processes articles, ranks them with a scoring rule and renders news graphics for publication.","Pipeline thu thập và xử lý bài viết, xếp hạng theo quy tắc chấm điểm rồi tạo đồ họa tin tức."]},
    {id:"careerflow",name:"CareerFlow AI",domain:"careers",repo:"careerflow-ai",skills:["pipelines","analytics","ml","serving"],tech:["Python","Prefect","Polars","dbt","XGBoost","MLflow","FastAPI","MinIO"],
     summary:["Connect a job-data lakehouse to an application tracker.","Kết nối kho dữ liệu việc làm với công cụ theo dõi ứng tuyển."],
     detail:["Job records move through a lakehouse into analytical tables that support job search and career workflows. Prefect orchestrates the pipeline and MLflow tracks modeling experiments.","Dữ liệu việc làm đi qua lakehouse đến các bảng phân tích cho tìm việc và theo dõi hồ sơ. Prefect điều phối pipeline, MLflow theo dõi thử nghiệm mô hình."]},
    {id:"agentops",name:"AgentOps Platform",domain:"developer",repo:"agentOpsPlatform",skills:["pipelines","analytics","ml","streaming","serving"],tech:["Python","Kafka","PySpark","Airflow","dbt","PostgreSQL","MLflow","FastAPI","MinIO"],
     summary:["Trace agent events from a stream into analytics and evaluation tables.","Theo dõi sự kiện của agent từ luồng dữ liệu đến bảng phân tích và đánh giá."],
     detail:["Kafka and PySpark process agent telemetry. A lakehouse and warehouse hold the records used for monitoring and model evaluation.","Kafka và PySpark xử lý dữ liệu vận hành của agent. Lakehouse và kho phân tích lưu dữ liệu cho giám sát và đánh giá mô hình."]},
    {id:"careflow",name:"DE CareFlow",domain:"health",repo:"DE-CAREFLOW",skills:["serving","streaming"],tech:["React","Node.js","Socket.IO","Prisma","SQLite"],
     summary:["Coordinate outpatient queues and update clinic displays as events arrive.","Điều phối hàng đợi ngoại trú và cập nhật màn hình phòng khám khi có sự kiện."],
     detail:["Connects patient registration, queue priorities and clinical displays through events. Socket.IO propagates changes to staff and waiting-room screens.","Kết nối đăng ký, ưu tiên hàng đợi và màn hình phòng khám qua sự kiện. Socket.IO chuyển cập nhật đến nhân viên và màn hình phòng chờ."]},
    {id:"weather-stream",name:"Real-Time Weather DB",domain:"weather",repo:"Real-Weather-DB",skills:["pipelines","serving","streaming"],tech:["Python","Kafka","PostgreSQL","FastAPI","React"],
     summary:["Stream weather readings for Vietnamese cities into PostgreSQL.","Đưa quan trắc thời tiết của các thành phố Việt Nam theo luồng vào PostgreSQL."],
     detail:["Kafka separates collection from storage. A consumer upserts city observations into PostgreSQL, making them available through an API and web interface.","Kafka tách khâu thu thập khỏi khâu lưu trữ. Consumer cập nhật quan trắc vào PostgreSQL để API và giao diện web truy vấn."]},
    {id:"spotify",name:"Spotify AI Pipeline",domain:"media",repo:"Spotify-AI-Pipeline",skills:["pipelines","analytics","ml"],tech:["Python","Dagster","dbt","MinIO","PostgreSQL","pgvector","Streamlit"],
     summary:["Turn listening history into analytics and semantic playlist search.","Biến lịch sử nghe nhạc thành dữ liệu phân tích và tìm playlist theo ngữ nghĩa."],
     detail:["Dagster coordinates ingestion, dbt transforms listening history and pgvector powers track search. A Streamlit dashboard exposes the resulting listening patterns.","Dagster điều phối thu thập, dbt chuyển đổi lịch sử nghe và pgvector hỗ trợ tìm bài hát. Dashboard Streamlit hiển thị thói quen nghe nhạc."]}
  ]
};
