#import "AppDelegate.h"
#import <React/RCTBridge.h>
#import <React/RCTBundleURLProvider.h>
#import <React/RCTRootView.h>
#import "SplashViewController.h"
#import <React/RCTLinkingManager.h>

@interface AppDelegate () <RCTBridgeDelegate>

@property (strong, nonatomic) UIWindow *window;
@property (strong, nonatomic) SplashViewController *splashViewController;
@property (strong, nonatomic) UIView *privacyView; // View to obscure the content

@end

@implementation AppDelegate

- (BOOL)application:(UIApplication *)app openURL:(NSURL *)url options:(NSDictionary<UIApplicationOpenURLOptionsKey,id> *)options {
  return [RCTLinkingManager application:app openURL:url options:options];
}

- (BOOL)application:(UIApplication *)application continueUserActivity:(NSUserActivity *)userActivity restorationHandler:(void (^)(NSArray<id<UIUserActivityRestoring>> * _Nullable))restorationHandler {
  return [RCTLinkingManager application:application continueUserActivity:userActivity restorationHandler:restorationHandler];
}

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions {
  // Initialize the window
  self.window = [[UIWindow alloc] initWithFrame:[UIScreen mainScreen].bounds];
  
  // Set up the splash screen
  self.splashViewController = [[SplashViewController alloc] init];
  self.window.rootViewController = self.splashViewController;
  [self.window makeKeyAndVisible];
  
  // Check if screenshot protection is enabled from environment
  NSString *enableProtection = [[[NSProcessInfo processInfo] environment] objectForKey:@"ENABLE_SCREENSHOT_PROTECTION"];
  BOOL shouldEnableScreenshotProtection = [enableProtection isEqualToString:@"true"];
  
  if (shouldEnableScreenshotProtection) {
    [[NSNotificationCenter defaultCenter] addObserver:self
                                             selector:@selector(appWillResignActive)
                                                 name:UIApplicationWillResignActiveNotification
                                               object:nil];
    [[NSNotificationCenter defaultCenter] addObserver:self
                                             selector:@selector(appDidBecomeActive)
                                                 name:UIApplicationDidBecomeActiveNotification
                                               object:nil];
  }
  
  // Transition to the React Native app after a delay or when your splash screen is ready
  [self performSelector:@selector(showReactNativeApp) withObject:nil afterDelay:2.0]; // Adjust delay as needed
  
  return YES;
}

- (void)showReactNativeApp {
  // Create the React Native root view
  RCTRootView *rootView = [[RCTRootView alloc] initWithBridge:[[RCTBridge alloc] initWithDelegate:self launchOptions:nil]
                                                    moduleName:@"FabMisr"
                                             initialProperties:nil];
  
  UIViewController *rootViewController = [UIViewController new];
  rootViewController.view = rootView;
  
  // Transition to the React Native root view
  self.window.rootViewController = rootViewController;
}

- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge {
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@".expo/.virtual-metro-entry"];
#else
  return [[NSBundle mainBundle] URLForResource:@"main" withExtension:@"jsbundle"];
#endif
}

#pragma mark - Privacy View Methods

- (void)appWillResignActive {
  // Add a privacy view to obscure the content
  if (!self.privacyView) {
    self.privacyView = [[UIView alloc] initWithFrame:[UIScreen mainScreen].bounds];
    self.privacyView.backgroundColor = [UIColor blackColor];
    [self.window addSubview:self.privacyView];
  }
}

- (void)appDidBecomeActive {
  // Remove the privacy view
  if (self.privacyView) {
    [self.privacyView removeFromSuperview];
    self.privacyView = nil;
  }
}

@end
