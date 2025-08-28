
const Pdf_FILE = 'http://localhost:5173/CV_Frederick_BIJANJA_2025.pdf';


const App = () => {
  const downloadFilAtURL = (url) =>{
    const fileName= url.split('/').pop();
    const aTag = document.createElement('a');
    aTag.href = url;
    aTag.setAttribute('download', fileName);
    document.body.appendChild(aTag);
    aTag.click();
    aTag.remove();

  }
  return (
    <div className='App'>
      <button onClick={() => {downloadFilAtURL(Pdf_FILE)}}> Dowload File</button>
    </div>
  )
}

export default App