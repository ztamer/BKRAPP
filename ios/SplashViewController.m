#import "SplashViewController.h"
#import <AVFoundation/AVFoundation.h>

@interface SplashViewController ()

@property (strong, nonatomic) AVPlayer *player;

@end

@implementation SplashViewController

- (void)viewDidLoad {
    [super viewDidLoad];
    
    NSURL *videoURL = [[NSBundle mainBundle] URLForResource:@"ios-video-splash" withExtension:@"mp4"];
    self.player = [AVPlayer playerWithURL:videoURL];
    AVPlayerLayer *playerLayer = [AVPlayerLayer playerLayerWithPlayer:self.player];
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
    UIStoryboard *storyboard = [UIStoryboard storyboardWithName:@"Main" bundle:nil];
    UIViewController *mainViewController = [storyboard instantiateInitialViewController];
    UIApplication.sharedApplication.delegate.window.rootViewController = mainViewController;
}

@end
