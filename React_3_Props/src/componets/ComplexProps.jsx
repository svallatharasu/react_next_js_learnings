function UserCard({ user, stats, theme, actions }) {
    return (
        <div className={`p-4 rounded-lg shadow-md ${theme.cardBg}`}>
            <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl mr-4">{user.avatar}</div>
                <div>
                    <h2 className="text-xl font-bold">{user.name}</h2>
                    <p className="text-sm text-gray-600">{user.email}</p>
                </div>
                {stats && (
                    <div className="flex gap-8 mt-4">
                        {Object.entries(stats).map(([key, value]) => (
                            <div key={key} className="mr-4">
                                <span className="font-semibold">{key}:</span>
                                <span className="ml-2">{value}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

function ComplexProps() {
    const users = [
        {
            user: {
                id: "u1",
                name: "Alice Johnson",
                email: "alice@example.com",
                avatar: "👩",
                role: "Admin",
                status: "Active",
            },

            stats: {
                posts: 145,
                followers: 2834,
                following: 421,
            },

            theme: {
                cardBg: "bg-gradient-to-r from-purple-200 to-purple-100",
                badgeBg: "bg-purple-300",
                buttonPrimary: "bg-purple-700 text-white",
                buttonSecondary: "bg-gray-200 text-black",
            },

            actions: {
                primary: {
                    label: "View Profile",
                    onClick: () => alert("Viewing Alice's profile"),
                },
                secondary: {
                    label: "Message",
                    onClick: () => alert("Messaging Alice"),
                },
            },
        },

        {
            user: {
                id: "u2",
                name: "Bob Smith",
                email: "bob@example.com",
                avatar: "👨‍💻",
                role: "Developer",
                status: "Online",
            },

            stats: {
                projects: 28,
                commits: 1523,
                reviews: 89,
            },

            theme: {
                cardBg: "bg-gradient-to-r from-green-200 to-green-100",
                badgeBg: "bg-green-300",
                buttonPrimary: "bg-green-700 text-white",
                buttonSecondary: "bg-gray-200 text-black",
            },

            actions: {
                primary: {
                    label: "View Profile",
                    onClick: () => alert("Viewing Bob's profile"),
                },
                secondary: {
                    label: "Collaborate",
                    onClick: () => alert("Collaborating with Bob"),
                },
            },
        },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h3>User Profile Card</h3>
                {users.map((userData, index) => (<UserCard
                    key={userData.user.id}
                    {...userData}></UserCard>
                ))}
            </div>
        </div>
    )
}

export default ComplexProps;