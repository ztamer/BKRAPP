import UIKit
import AVKit

class SplashViewController: UIViewController {
    override func viewDidLoad() {
        super.viewDidLoad()
        
        // Set up the AVPlayer
        let videoURL = Bundle.main.url(forResource: "splash", withExtension: "mp4")!
        let player = AVPlayer(url: videoURL)
        let playerLayer = AVPlayerLayer(player: player)
        
        // Set player layer frame
        playerLayer.frame = view.bounds
        view.layer.addSublayer(playerLayer)
        
        // Play the video
        player.play()
        
        // Add a completion handler to transition to the main content
        NotificationCenter.default.addObserver(self, selector: #selector(videoDidFinish), name: .AVPlayerItemDidPlayToEndTime, object: player.currentItem)
    }
    
    @objc func videoDidFinish() {
        // Transition to the main view controller
        let mainViewController = UIStoryboard(name: "Main", bundle: nil).instantiateInitialViewController()!
        UIApplication.shared.windows.first?.rootViewController = mainViewController
    }
}
