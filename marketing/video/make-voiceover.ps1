# Records the voiceover lines with the Windows "Heera" (English - India) voice.
# Run in Windows PowerShell 5.1:  powershell -File make-voiceover.ps1 [-Voice Ravi]
param([string]$Voice = "Heera", [string]$Rate = "+4%")

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media.SpeechSynthesis, ContentType = WindowsRuntime]
$null = [Windows.Storage.Streams.DataReader, Windows.Storage.Streams, ContentType = WindowsRuntime]

$asTask = [System.WindowsRuntimeSystemExtensions].GetMethods() |
  Where-Object { $_.Name -eq "AsTask" -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' } |
  Select-Object -First 1
function Wait-Op($op, [type]$type) {
  $task = $asTask.MakeGenericMethod($type).Invoke($null, @($op))
  $task.Wait(-1) | Out-Null
  $task.Result
}

$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$synth.Voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.DisplayName -like "*$Voice*" } | Select-Object -First 1
if (-not $synth.Voice) { throw "Voice $Voice not installed" }

# Spoken text (spelled for the voice). Captions in the video use clean text.
$lines = @(
  "India's skies are growing faster than ever.",
  "Every flight needs skilled people. <say-as interpret-as='characters'>JIS</say-as> Consultancy, in association with G M R Aero, builds that talent.",
  "Cabin crew, who make every journey memorable.",
  "Aircraft maintenance technicians, who keep fleets flying safely.",
  "Ground staff and airport teams, who keep every flight on time.",
  "Our Recruit, Train, Deploy model makes candidates job-ready, in Chennai classrooms, or online.",
  "The same model powers healthcare,",
  "hospitality,",
  "and tourism.",
  "<say-as interpret-as='characters'>JIS</say-as> Consultancy. <break time='200ms'/> Recruit. Train. Deploy. <break time='200ms'/> Visit <say-as interpret-as='characters'>JIS</say-as> consultancy dot com."
)

$outDir = Join-Path $PSScriptRoot "vo"
New-Item -ItemType Directory -Force $outDir | Out-Null
$lang = $synth.Voice.Language

for ($i = 0; $i -lt $lines.Count; $i++) {
  $ssml = "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='$lang'><voice name='$($synth.Voice.DisplayName)'><prosody rate='$Rate'>$($lines[$i])</prosody></voice></speak>"
  $stream = Wait-Op ($synth.SynthesizeSsmlToStreamAsync($ssml)) ([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
  $reader = New-Object Windows.Storage.Streams.DataReader($stream.GetInputStreamAt(0))
  $size = [uint32]$stream.Size
  Wait-Op ($reader.LoadAsync($size)) ([uint32]) | Out-Null
  $bytes = New-Object byte[] $size
  $reader.ReadBytes($bytes)
  $file = Join-Path $outDir ("{0:D2}.wav" -f ($i + 1))
  [IO.File]::WriteAllBytes($file, $bytes)
  # WAV duration from header: data bytes / byte rate
  $byteRate = [BitConverter]::ToInt32($bytes, 28)
  "{0:D2}.wav  {1:N2}s" -f ($i + 1), (($size - 44) / $byteRate)
}
