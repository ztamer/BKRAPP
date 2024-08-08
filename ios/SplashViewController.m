#import "SplashViewController.h"
#import <AVFoundation/AVFoundation.h>
#import "AppDelegate.h"
@interface SplashViewController ()

@property (strong, nonatomic) AVPlayer *player;

@end

@implementation SplashViewController

- (void)viewDidLoad {
    [super viewDidLoad];
    
    NSURL *videoURL = [[NSBundle mainBundle] URLForResource:@"ios-video-splash" withExtension:@"mp4"];
    self.player = [AVPlayer playerWithURL:videoURL];
    AVPlayerLayer *playerLayer = [AVPlayerLayer playerLayerWithPlayer:self.player];
  playerLayer.videoGravity = AVLayerVideoGravityResizeAspectFill; // Adjust video gravity if needed

    playerLayer.frame = self.view.bounds;
    [self.view.layer addSublayer:playerLayer];
    
    [self.player play];
    
    [[NSNotificationCenter defaultCenter] addObserver:self
                                             selector:@selector(videoDidFinish)
                                                 name:AVPlayerItemDidPlayToEndTimeNotification
                                               object:self.player.currentItem];
}

- (void)videoDidFinish {
    [self transitionToMainViewController];
}

- (void)transitionToMainViewController {
    // Instantiate your main view controller programmatically
    // Replace `MainViewController` with the actual view controller class name
    // Transition to the main view controller
  AppDelegate *appDelegate = (AppDelegate *)[UIApplication sharedApplication].delegate;
  [appDelegate showReactNativeApp];

  
}
@end

