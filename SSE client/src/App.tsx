import { useEffect, useState } from 'react';

function App() {
  //time is the state variable that will store the time from the server
  const [time, setTime] = useState('');
  const [connectionStatus, setConnectionStatus] = useState('Connecting...');

  useEffect(() => {
    console.log('Attempting to connect to SSE server...');
    const eventSource = new EventSource('http://localhost:3001/events');
    
    //event source is a built-in object that allows us to receive events from the server
    //onmessage is a built-in event that allows us to receive or listen to messages from the server
    eventSource.onmessage = (event) => {
      console.log('Received SSE message:', event.data);
      //parse the data from the server
      const data = JSON.parse(event.data);
      //set the time to the data from the server
      setTime(data.time);
    };

    // Add connection event handlers
    eventSource.onopen = (event) => {
      console.log('SSE connection opened:', event);
      setConnectionStatus('Connected');
    };

    eventSource.onerror = (event) => {
      console.error('SSE connection error:', event);
      setConnectionStatus('Error - Check console');
    };

    //close the event source when the component unmounts
    return () => {
      console.log('Closing SSE connection...');
      eventSource.close();
    };
    //empty dependency array means that the effect will only run once when the component mounts
  }, []);

  return (
    //div is a built-in html element that allows us to create a container for our content
    <div>
      {/* h1 is a built-in html element that allows us to create a heading */}
      <h1>Server-Sent Events Demo</h1>
      {/* p is a built-in html element that allows us to create a paragraph */}
      <p>Connection Status: <span style={{ color: connectionStatus === 'Connected' ? 'green' : 'red' }}>{connectionStatus}</span></p>
      <p>Current Time: {time}</p>
      
    </div>
  );
}

export default App;