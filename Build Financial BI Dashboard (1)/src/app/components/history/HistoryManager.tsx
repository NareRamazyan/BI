import { useState, useEffect } from 'react';
import { Upload, File, Trash2, Calendar, CheckCircle, XCircle } from 'lucide-react';
import { apiService } from '../../services/api';

interface HistoryFile {
  id: string;
  fileName: string;
  data: any[];
  createdAt: string;
}
interface HistoryManagerProps {
  onFileSelect: (data: any[]) => void;
}

export function HistoryManager({ onFileSelect }: HistoryManagerProps) {
  const [files, setFiles] = useState<HistoryFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      setIsLoading(true);
      try {
        const response = await apiService.getHistory();
        if (response.success) {
          setFiles(response.data || []);
        } else {
          setMessage(response.message || 'Չի հաջողվում բեռնել պատմությունը');
        }
      } catch (err) {
        setMessage('Ցանցային սխալ. Խնդրում ենք փորձել կրկին.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    handleFiles(droppedFiles);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      handleFiles(selectedFiles);
    }
  };

  const parseCSV = async (file: File) => {
  const text = await file.text();
  console.log("Raw CSV text:", text); 

  const rows = text.split(/\r?\n/).filter(line => line.trim() !== "");
  if (rows.length < 2) return []; 

  const delimiter = rows[0].includes(';') ? ';' : ',';
  const headers = rows[0].split(delimiter).map((h) => h.trim().replace(/^"|"$/g, ''));

  const result = rows.slice(1).map((line) => {
    const values = line.split(delimiter).map((value) => value.trim().replace(/^"|"$/g, ''));
    return headers.reduce((obj, header, index) => {
      obj[header] = values[index] ?? '';
      return obj;
    }, {} as Record<string, any>);
  });

  console.log("Parsed result:", result); 
  return result;
};

  const parseJSON = async (file: File) => {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) return parsed;
    if (parsed && Array.isArray(parsed.data)) return parsed.data;
    return [];
  };

  const handleFiles = async (uploadedFiles: File[]) => {
    setIsUploading(true);
    setMessage('');

    try {
      for (const file of uploadedFiles) {

        let transactions: any[] = [];
        if (file.name.endsWith('.csv')) {
          transactions = await parseCSV(file);
        } else if (file.name.endsWith('.json')) {
          transactions = await parseJSON(file);
        }

        if (transactions.length === 0) {
          setMessage(`Ֆայլը ${file.name} դատարկ է կամ սխալ է.`);
          continue; 
        }

        const result = await apiService.uploadHistory(file.name, transactions);
        
        if (!result.success) {
          setMessage(result.message || 'Ներբեռնումը ձախողվեց');
        }
      }

      const response = await apiService.getHistory();
      if (response.success) {
        setFiles(response.data || []);
      }
    } catch (err) {
      setMessage('Ներբեռնման ընթացքում տեղի ունեցավ սխալ.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    setMessage('');
    try {
      await apiService.deleteHistory(id);
      setFiles((prev) => prev.filter((file) => file.id !== id));
    } catch (err) {
      setMessage('Չի հաջողվում ջնջել պատմությունը.');
    } finally {
      setShowDeleteConfirm(null);
    }
  };

  const formatDate = (date: string) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(date));
  };

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <div className="bg-white border border-gray-200 shadow-md rounded-xl p-6">
        <h3 className="text-xl font-semibold mb-6" style={{ color: '#2D3E50' }}>Բիզնես տվյալների ներբեռնում</h3>

        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
            isDragging
              ? 'border-gray-400 bg-gray-100'
              : 'border-gray-300 hover:border-gray-400 bg-gray-50'
          }`}
        >
          <Upload className={`w-16 h-16 mx-auto mb-4 ${isDragging ? 'text-gray-600' : 'text-gray-400'}`} />
          <h4 className="text-xl font-semibold mb-2" style={{ color: '#2D3E50' }}>
            {isDragging ? 'Drop files here' : 'Drag & drop your files here'}
          </h4>
          <p className="text-gray-600 mb-4">or</p>
          <label className="inline-block">
            <input
              type="file"
              multiple
              accept=".csv,.json"
              onChange={handleFileInput}
              className="hidden"
            />
            <span className="text-white font-semibold px-6 py-3 rounded-lg cursor-pointer transition-colors inline-block hover:opacity-90" style={{ backgroundColor: '#2D3E50' }}>
              Ընտրել ֆայլեր
            </span>
          </label>
          <p className="text-gray-500 text-sm mt-4">Supported formats: CSV, JSON (Max 50MB)</p>
        </div>
      </div>

      {/* File List */}
      <div className="bg-white border border-gray-200 shadow-md rounded-xl p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
          <h3 className="text-xl font-semibold" style={{ color: '#2D3E50' }}>Ներբեռնման պատմություն</h3>
          <button
            disabled={isUploading}
            className="bg-[#2D3E50] text-white px-4 py-2 rounded-lg transition-all shadow-sm hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isUploading ? 'Ներբեռնվում է...' : 'Ներբեռնումները'}
          </button>
        </div>

        {message && (
          <div className="mb-4 p-4 rounded-lg bg-yellow-50 border border-yellow-200 text-yellow-800 text-sm">
            {message}
          </div>
        )}

        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2D3E50] mx-auto mb-4"></div>
            <p className="text-gray-600">Բեռնում է ներբեռնման պատմությունը...</p>
          </div>
        ) : files.length === 0 ? (
          <div className="text-center py-12">
            <File className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">Դեռևս ֆայլեր չեն ներբեռնվել</p>
          </div>
        ) : (
          <div className="space-y-3">
            {files.map((file) => (
              <div 
                onClick={() => onFileSelect(file.data)} key={file.id} className="relative">
                <div className="flex items-center gap-4 p-4 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 shadow-sm transition-colors">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gray-200">
                    <CheckCircle className="w-6 h-6" style={{ color: '#2D3E50' }} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold truncate" style={{ color: '#2D3E50' }}>{file.fileName}</h4>
                    <div className="flex flex-wrap items-center gap-4 mt-1 text-sm text-gray-600">
                      <span>{file.data?.length ?? 0} գրառում</span>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(file.createdAt)}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation(); 
                      setShowDeleteConfirm(file.id);
                    }}
                    className="text-gray-400 hover:text-red-500 transition-colors p-2 relative z-20"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>

                {/* Delete Confirmation */}
                {showDeleteConfirm === file.id && (
                  <div className="absolute inset-0 bg-white/95 backdrop-blur-sm rounded-lg flex items-center justify-center gap-3 z-10 border border-gray-200">
                    <p className="font-semibold" style={{ color: '#2D3E50' }}>Ջնջե՞լ այս ֆայլը</p>
                    <button
                      onClick={() => handleDelete(file.id)}
                      className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
                    >
                      Ջնջել
                    </button>
                    <button
                      onClick={() => setShowDeleteConfirm(null)}
                      className="bg-gray-200 hover:bg-gray-300 font-semibold px-4 py-2 rounded-lg transition-colors"
                      style={{ color: '#2D3E50' }}
                    >
                      Չեղարկել
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Info Card */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h4 className="font-semibold mb-2 flex items-center gap-2" style={{ color: '#2D3E50' }}>
          <span style={{ color: '#2D3E50' }}></span> Ֆայլի ձևաչափի ցուցումներ
        </h4>
        <ul className="text-gray-600 text-sm space-y-1">
          <li>• CSV ֆայլերը պետք է ունենան սյունակներ՝ Date, Department, Revenue, Costs</li>
          <li>• JSON ֆայլերը պետք է ունենան այս ձևաչափը՝ {`{ "data": [...] }`}</li>
          <li>• Ամսաթիվը՝ YYYY-MM-DD (օրինակ՝ "2026-04-01")</li>
          <li>• Առավելագույն ֆայլի չափը՝ 50 MB</li>
        </ul>
      </div>
    </div>
  );
}
