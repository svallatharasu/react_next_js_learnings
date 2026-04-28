// Children Props is one of the most fundamental concepts in the JS to know.
// Another Functional Component used inside the main component is called children props.
// Children Props is the best practice to make the JS rendering on above bar.

function Card({ children, title, description, colors }) {
    const colorClasses = {
        blue: 'bg-blue-500 text-white',
        green: 'bg-green-500 text-white',
        red: 'bg-red-500 text-white',
        purple: 'border-purple-500 text-white',
    };

    return (
        <div className={`border-l-4 ${colorClasses[colors]} p-6 rounded-lg shadow-md`}>
            {title && (<h3 className={`border-l-4 ${colorClasses[colors]} pl-2 mb-2 text-lg font-semibold`}>{title}</h3>)}
            {description && <p className="text-amber-50">{description}</p>}
            {children}
        </div>
    )
}

function Container({ children, layout = 'vertical' }) {
    const layoutClasses = {
        'vertical': 'flex flex-col gap-4',
        'horizontal': 'flex flex-row gap-4',
        'grid': 'grid grid-cols-2 gap-4',
    };

    return (
        <div className={layoutClasses[layout]}>
            {children}
        </div>
    )
}

function ChildrenProps() {
    return (
        <section className="p-8 bg-white rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold mb-4">Children Props</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.</p>
            <div className="space-y-4">
                <h3>Card Components</h3>
                <Container layout="grid">
                    <Card title ="Card 1" description="This is the first card." colors="blue">
                        <div>
                            <h2>User Profile</h2>
                            <p><b>Name:</b> John Doe</p>
                            <p><b>Age:</b> 30</p>
                            <p><b>Location:</b> New York</p>
                        </div>
                    </Card>
                    <Card title ="Card 1" description="This is the first card." colors="blue">
                        <div>
                            <h2>User Profile</h2>
                            <p><b>Name:</b> John Doe</p>
                            <p><b>Age:</b> 30</p>
                            <p><b>Location:</b> New York</p>
                        </div>
                    </Card>
                    <Card title ="Card 1" description="This is the first card." colors="blue">
                        <div>
                            <h2>User Profile</h2>
                            <p><b>Name:</b> John Doe</p>
                            <p><b>Age:</b> 30</p>
                            <p><b>Location:</b> New York</p>
                        </div>
                    </Card>
                </Container>
            </div>
        </section>
    )
}
export default ChildrenProps;