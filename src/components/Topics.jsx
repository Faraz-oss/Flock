const Topics = () => {
  const topics = [
    {
      id: 1,
      date: "29.Jun.2021",
      title: "Volunteer Status & Hours",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      image: "/assets/images/status.png",
    },
    {
      id: 2,
      date: "22.Jun.2021",
      title: "Volunteer Status & Hours",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      image: "/assets/images/statushou.png",
    },
    {
      id: 3,
      date: "20.Jun.2021",
      title: "Volunteer Status & Hours",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      image: "/assets/images/statusend.png",
    },
  ];

  const featuredTopic = {
    date: "20.Jun.2021",
    title: "Volunteer Status & Hours",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "/assets/images/statusend.png",
  };

  return (
    <section className="py-12 bg-white w-full px-4 md:px-16 lg:px-24 xl:px-32">
      <div className="mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10">
          Featured Topics
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            {topics.map((topic) => (
              <div
                key={topic.id}
                className="flex gap-4 border-b border-gray-200 pb-6"
              >
                <div className="w-24 h-24 rounded-lg overflow-hidden">
                  <img
                    src={topic.image}
                    alt={topic.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <p className="text-sm text-gray-500">{topic.date}</p>
                  <h3 className="text-lg font-bold text-gray-900">
                    {topic.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {topic.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="h-64 w-full">
              <img
                src={featuredTopic.image}
                alt={featuredTopic.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 bg-gray-50">
              <p className="text-sm text-gray-500 mb-2">
                {featuredTopic.date}
              </p>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {featuredTopic.title}
              </h3>
              <p className="text-sm text-gray-600">
                {featuredTopic.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Topics;
